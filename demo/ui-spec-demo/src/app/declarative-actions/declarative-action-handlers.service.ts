import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import type { SmzNavigateRendererActionEvent, SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';

import {
  DECLARATIVE_DEMO_API_CALL_METHOD_ALLOWLIST,
  DECLARATIVE_DEMO_NAVIGATE_PATH_PREFIX_ALLOWLIST,
  getDeclarativeDemoApiCallOriginPrefixAllowlist,
} from './declarative-action-allowlists';

/**
 * Reference routing of **catalog-named** `action` events (**FR-005**): Router, HTTP, and NGXS-style dispatch.
 * Out-of-policy operations are **no-ops** (no navigation, no network).
 */
@Injectable({ providedIn: 'root' })
export class DeclarativeActionHandlersService {
  private readonly router = inject(Router);

  private readonly httpClient = inject(HttpClient);

  /**
   * Entry point for the demo host: resolve **`actionName`** + **`params`** (and **form context** when present).
   */
  public handle(event: SmzRendererActionEvent): void {
    switch (event.actionName) {
    case 'navigate': {
      this.handleNavigate(event as SmzNavigateRendererActionEvent);

      return;
    }

    case 'apiCall': {
      this.handleApiCall(event);

      return;
    }

    case 'dispatch': {
      this.handleDispatch(event);

      return;
    }

    default: {
      return;
    }
    }
  }

  private handleNavigate(event: SmzNavigateRendererActionEvent): void {
    const destination = event.destination;

    if (!this.isAllowedNavigateDestination(destination)) {
      return;
    }

    void this.router.navigateByUrl(destination);
  }

  private isAllowedNavigateDestination(path: string): boolean {
    if (path === '' || !path.startsWith('/')) {
      return false;
    }

    return DECLARATIVE_DEMO_NAVIGATE_PATH_PREFIX_ALLOWLIST.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
  }

  private handleApiCall(event: SmzRendererActionEvent): void {
    if (event.actionName !== 'apiCall') {
      return;
    }

    const method = typeof event.params['method'] === 'string' ? event.params['method'].toUpperCase() : '';
    const url = typeof event.params['url'] === 'string' ? event.params['url'] : '';

    if (method === '' || url === '' || !DECLARATIVE_DEMO_API_CALL_METHOD_ALLOWLIST.has(method)) {
      return;
    }

    if (!this.isAllowedApiUrl(url)) {
      return;
    }

    if (method === 'GET') {
      this.httpClient.get(url).subscribe(() => {});

      return;
    }

    const body = event.params['body'];

    this.httpClient.post(url, body === undefined ? {} : body).subscribe(() => {});
  }

  private isAllowedApiUrl(url: string): boolean {
    try {
      const parsed = new URL(url, globalThis.location?.origin ?? 'http://localhost');

      return getDeclarativeDemoApiCallOriginPrefixAllowlist().some((prefix) => parsed.href.startsWith(prefix));
    }
    catch {
      return false;
    }
  }

  private handleDispatch(event: SmzRendererActionEvent): void {
    if (event.actionName !== 'dispatch') {
      return;
    }

    const actionType = typeof event.params['type'] === 'string' ? event.params['type'] : '';

    if (actionType === '' || !actionType.startsWith('[')) {
      return;
    }

    const payload = event.params['payload'];

    // eslint-disable-next-line no-console -- demo reference: production apps wire `Store.dispatch(MyAction)` here
    console.log('[declarative-demo] dispatch (no-op):', actionType, payload);
  }
}
