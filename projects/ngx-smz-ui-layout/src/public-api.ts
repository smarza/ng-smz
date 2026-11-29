/*
 * Public API Surface of ngx-smz-ui-layout
 */

export * from './lib/layout/component/app.layout';
export * from './lib/config';

export type { Footer } from './lib/layout/component/app.footer';
export type { Topbar, TopbarValue } from './lib/layout/component/app.topbar';

export { AppFloatingConfigurator } from './lib/layout/component/app.floatingconfigurator';

export { AccessPageComponent } from './lib/errors/access';
export { ErrorPageComponent } from './lib/errors/error';
export { NotfoundPageComponent } from './lib/errors/notfound';
export { ErrorsRoutes } from './lib/errors/errors.routes';
export { ErrorPagesConfigService } from './lib/errors/errors-pages-service';

export { LayoutService } from './lib/layout/service/layout.service';
export type { LayoutConfig, LayoutState } from './lib/layout/service/layout.service';

export { RouteLayoutService } from './lib/layout/service/route-layout.service';
export type { LayoutRouteData, LayoutRouteMode } from './lib/layout/service/route-layout.service';
export { LayoutLoaderService } from './lib/layout/service/layout-loader.service';
export type { LayoutLoaderSource } from './lib/layout/service/layout-loader.service';
export { AppLoader } from './lib/layout/component/app.loader';
export type { LayoutLoader, LayoutLoaderType } from './lib/layout/component/app.loader';
export { AppAssistance } from './lib/layout/component/app.assistance';
export type { LayoutAssistance, LayoutAssistanceButtonPosition } from './lib/layout/component/app.assistance';

// LOGGING
export * from './lib/logging/config';
export type { ScopedLogger } from'./lib/logging/logging.service';
export { LoggingService } from './lib/logging/logging.service';
export { LoggingScope } from './lib/logging/logging-scope';
export type { LoggingConfig } from './lib/logging/logging-config';

// DESIGN SYSTEM GALLERY
export * from './lib/gallery';
