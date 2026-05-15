import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { BaseApiService } from '@ngx-smz/core';
import { environment } from '../../../../../../environments/environment';
import { PlantDetails } from './plant-details';


@Injectable({ providedIn: 'root' })
export class PlantsService extends BaseApiService {
  private endpoint = `${environment.serverUrl}/api/web/plants`;

  constructor(private readonly http: HttpClient) {
    super();
  }

  public all(): Observable<PlantDetails[]> {
    return this.http.get<PlantDetails[]>(`${this.endpoint}`, this.generateDefaultHeaders({}));
  }
}

