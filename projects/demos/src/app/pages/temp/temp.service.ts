import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService, GlobalInjector } from '@ngx-smz/core';

@Injectable({providedIn: 'root'})
export class TempService extends BaseApiService {

  constructor(private http: HttpClient) {
    super();
  }

  public dispatchSafeExceptionTest(): Observable<unknown> {
    const payload = {
      sessionToken: '1234567890',
      tenant: '1234567890',
      username: '1234567890'
    };

    const url = 'https://localhost:44301/api/ca/login';

    return this.http.post<void>(url, payload,
      this.generateDefaultHeaders({...GlobalInjector.config.rbkUtils.notifications.httpBehavior, errorHandlingType: 'toast' }));
  }

  public dispatchValidationExceptionTest(): Observable<unknown> {
    const payload = {
      name: 'ab',
    };

    const url = 'https://localhost:44301/api/assets';

    return this.http.post<void>(url, payload,
      this.generateDefaultHeaders({...GlobalInjector.config.rbkUtils.notifications.httpBehavior, errorHandlingType: 'toast' }));
  }

  public dispatch500ErrorTest(): Observable<unknown> {
    const payload = {
      name: 2,
    };

    const url = 'https://localhost:44301/api/assets';

    return this.http.post<void>(url, payload,
      this.generateDefaultHeaders({...GlobalInjector.config.rbkUtils.notifications.httpBehavior, errorHandlingType: 'toast' }));
  }

}

