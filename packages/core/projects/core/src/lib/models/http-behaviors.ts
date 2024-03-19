import { HttpBehaviorParameters } from '../http/base-api.service';

export class HttpBehaviors {
  defaultParameters!: HttpBehaviorParameters;
  constructor() {
    this.defaultParameters = {
      ignoreErrorHandling: false,
      compression: true,
      authentication: true,
      needToRefreshToken: true,
      loadingBehavior: 'global',
      errorHandlingType: 'dialog',
      localLoadingTag: null,
      restoreStateOnError: true,
      useWindowsAuthentication: false,
      mockedUserId: null
    };
  }
}