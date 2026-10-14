import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseApiService } from '../../../modules/rbk-utils/http/base-api.service';
import { Observable } from 'rxjs';
import { SmzCommentsDetails } from '../../../modules/smz-comments/models/comments-details';
import { CreateComment } from '../../../modules/smz-comments/models/create-comment';
import { SmzEnvironment } from '../../../config';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

@Injectable({
  providedIn: 'root'
})
export class CommentsService extends BaseApiService {
  private readonly environment = inject(SmzEnvironment);
  private endpoint = 'api/comments';

  constructor(private http: HttpClient) {
    super();
  }

  private getEndpoint(): string {
    return `${this.environment.serverUrl}/${this.endpoint}`;
  }

  public all(id: string, loaderOverride: boolean = false): Observable<SmzUiTreeNode<SmzCommentsDetails>[]> {
    return this.http.get<SmzUiTreeNode<SmzCommentsDetails>[]>(`${this.getEndpoint()}/${id}`,
      this.generateDefaultHeaders({ compression: true, loadingBehavior: loaderOverride ? 'none' : 'global', authentication: true }));
  }

  public create(creation: CreateComment, loaderOverride: false = false): Observable<SmzUiTreeNode<SmzCommentsDetails>[]> {
    return this.http.post<SmzUiTreeNode<SmzCommentsDetails>[]>(`${this.getEndpoint()}`, creation,
      this.generateDefaultHeaders({ compression: false, loadingBehavior: loaderOverride ? 'none' : 'global', authentication: true }));
  }

}
