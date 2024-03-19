import { Injectable, Signal, WritableSignal, computed, inject, signal } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { compareInsensitive } from '../common/utils';
import { LoggerService } from '../logger/logger.service';
import { GlobalInjector } from '../common/global-injector';

interface UserTokenData<T> {
  tenant: string | null;
  username: string | null;
  userdata: T | null;
  accessToken: string | null;
  refreshToken: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class UserTokenService {
  private readonly logger = inject(LoggerService);
  private readonly data: WritableSignal<UserTokenData<unknown>> = signal({ tenant: null, username: null, userdata: null, accessToken: null, refreshToken: null });
  public readonly isAuthenticated: Signal<boolean> = computed(() => this.data().userdata != null);
  public readonly userdata: Signal<any> = computed(() => this.data().userdata);
  public readonly tenant: Signal<any> = computed(() => this.data().tenant);
  public readonly username: Signal<any> = computed(() => this.data().username);
  public readonly accessToken: Signal<any> = computed(() => this.data().accessToken);
  public readonly refreshToken: Signal<any> = computed(() => this.data().refreshToken);
  private _storagePrefix: string = 'app';

  constructor() {
    this.retrieveLocalUserToken();
  }

  public retrieveLocalUserToken(): void {
    this.logger.info('Loading UserToken from storage');

    const accessToken = localStorage.getItem(this._storagePrefix + '_access_token');
    const refreshToken = localStorage.getItem(this._storagePrefix + '_refresh_token');
    const userdata = this.generateUserData(accessToken!);

    this.data.set({ tenant: userdata?.tenant, username: userdata?.username, userdata, accessToken, refreshToken });
  }

  public setStoragePrefix(prefix: string): void {
    this._storagePrefix = prefix;
  }

  public unRegisterUser(): void {
    localStorage.removeItem(this._storagePrefix + '_access_token');
    localStorage.removeItem(this._storagePrefix + '_refresh_token');

    this.data.set({ tenant: null, username: null, userdata: null, accessToken: null, refreshToken: null });
  }

  public registerUser(accessToken: string, refreshToken: string): void {
    this.logger.info('Registering new UserToken');

    const userdata = this.generateUserData(accessToken!);
    this.data.set({ tenant: userdata?.tenant, username: userdata?.username, userdata, accessToken, refreshToken });

    localStorage.setItem(this._storagePrefix + '_access_token', accessToken);
    localStorage.setItem(this._storagePrefix + '_refresh_token', refreshToken);
  }

  private generateUserData(token: string): any {

    if (token == null) {
      this.logger.warn('No UserData because accessToken is null');
      return null;
    }

    const jwtDecoder = new JwtHelperService();
    const data = jwtDecoder.decodeToken(token);

    const user: any = {};

    const config = GlobalInjector.config.authentication;

    for (const key of config.accessTokenClaims ?? []) {
      const value = data[key.claimName];
      let finalValue: any;

      if (typeof value === 'string') {
        if (key.type === 'string') {
          finalValue = value;
        }
        else if (key.type === 'array') {
          finalValue = [value];
        }
        else if (key.type === 'boolean') {
          finalValue = compareInsensitive(value, 'true');
        }
        else {
          this.logger.error('Unsuported claim type in the ngx-rbk-utils library', value);
        }
      } else {
        if (key.type === 'string') {
          finalValue = [value];
        }
        else if (key.type === 'array') {
          finalValue = value;
        }
        else if (key.type === 'boolean') {
          finalValue = compareInsensitive(value, 'true');
        }
        else {
          this.logger.error('Unsuported claim type in the ngx-rbk-utils library', value);
        }
      }

      if (finalValue != null) {
        user[key.propertyName] = finalValue;
      }
      else {
        if (key.type === 'array') {
          user[key.propertyName] = [];
        }
        else if (key.type === 'string') {
          user[key.propertyName] = '';
        }
        else {
          this.logger.error('Unsupported type: ' + key.type + ', please update the library');
        }
      }
    }

    if (user.username === undefined) {
      user.username = '';
    }

    if (user.avatar === undefined) {
      user.avatar = '';
    }

    if (user.roles === undefined) {
      user.roles = [];
    }

    this.logger.info('New UserData', user);
    return user;
  }
}
