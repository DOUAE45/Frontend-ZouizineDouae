import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideHttpClient(withInterceptors([(req, next) => {
      const backend = process.env['BACKEND_URL'] ?? 'http://localhost:8081';
      return next(req.url.startsWith('/api/') ? req.clone({ url: new URL(req.url, backend).href }) : req);
    }]))
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);