import { JwtHelperService } from '@auth0/angular-jwt';
import { GlobalInjector } from '../../../common/services/global-injector';
import { compareInsensitive } from '../../../common/utils/utils';
import { BaseUserData } from '../../../modules/smz-access/models/base-user-data';

interface AccessTokenClaim {
  claimName: string;
  propertyName: string;
  type: string;
}

export function generateUserData(token: string): BaseUserData {
  const jwtDecoder = new JwtHelperService();
  const data = jwtDecoder.decodeToken(token) as Record<string, unknown>;

  const user: Record<string, unknown> = {};

  const claims = GlobalInjector.config.rbkUtils.authentication.accessTokenClaims;
  if (claims == null) {
    return user as unknown as BaseUserData;
  }

  for (const key of claims as AccessTokenClaim[]) {
    const value = data[key.claimName];
    let finalValue: string | string[] | boolean;

    if (typeof value === 'string') {
      if (key.type === 'string') {
        finalValue = value;
      }
      else if (key.type === 'array') {
        finalValue = [ value as string ];
      }
      else if (key.type === 'boolean') {
        finalValue = compareInsensitive(value as string, 'true');
      }
      else {
        throw new Error('Unsuported claim type in the ngx-rbk-utils library');
      }
    }
    else {
      if (key.type === 'string') {
        finalValue = [ value as string ];
      }
      else if (key.type === 'array') {
        finalValue = value as string[];
      }
      else if (key.type === 'boolean') {
        finalValue = compareInsensitive(value as string, 'true');
      }
      else {
        throw new Error('Unsuported claim type in the ngx-rbk-utils library');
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
        throw new Error('Unsupported type: ' + key.type + ', please update the library');
      }
    }

  }

  if (user['username'] === undefined) {
    user['username'] = '';
  }

  if (user['avatar'] === undefined) {
    user['avatar'] = '';
  }

  if (user['roles'] === undefined) {
    user['roles'] = [];
  }

  return user as unknown as BaseUserData;
}