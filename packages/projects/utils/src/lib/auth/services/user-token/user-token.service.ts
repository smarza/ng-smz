import { Injectable, inject } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { compareInsensitive } from '../../../common/utils';
import { LoggerService } from '../../../logger/logger.service';

@Injectable({
  providedIn: 'root',
})
export class UserTokenService {
  private readonly logger = inject(LoggerService);
  private _userdata: any | null = null;
  private _refreshToken: string | null = null;
  private _accessToken: string | null = null;
  private _storagePrefix: string = 'app';
  private _accessTokenClaims: { claimName: string; propertyName: string; type: 'string' | 'array' | 'boolean'; }[] = [];
  public get isAuthenticated(): boolean { return this.userData != null };
  public get userData() { return this._userdata; }
  public get refreshToken() { return this._refreshToken; }
  public get accessToken() { return this._accessToken; }

  public setStoragePrefix(prefix: string): void {
    this._storagePrefix = prefix;
  }

  public unRegisterUser(): void {
    this._userdata = null;
    this._refreshToken = null;
    this._accessToken = null;
  }

  public registerUser(accessToken: string, refreshToken: string): void {
    this.logger.info('Registering new UserToken');

    this._userdata = this.generateUserData(accessToken);
    this._accessToken = accessToken;
    this._refreshToken = refreshToken;

    localStorage.setItem(this._storagePrefix + '_access_token', accessToken);
    localStorage.setItem(this._storagePrefix + '_refresh_token', refreshToken);

    this.logger.info('New UserData', this._userdata);
  }

  private generateUserData(token: string): any {
    const jwtDecoder = new JwtHelperService();
    const data = jwtDecoder.decodeToken(token);

    const user: any = {};

    for (const key of this._accessTokenClaims) {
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

    return user;
  }
}
