import {
  AngularNodeAppEngine, createNodeRequestHandler, isMainModule, writeResponseToNodeResponse
} from '@angular/ssr/node';
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { resolve } from 'node:path';

const app = express();
const angular = new AngularNodeAppEngine();
const browserDist = resolve(import.meta.dirname, '../browser');
const backend = process.env['BACKEND_URL'] ?? 'http://localhost:8081';

app.use(createProxyMiddleware({
  target: backend,
  changeOrigin: true,
  pathFilter: (path) => path === '/api' || path.startsWith('/api/')
}));
app.use(express.static(browserDist, { maxAge: '1y', index: false, redirect: false }));
app.use((req, res, next) => {
  angular.handle(req)
    .then(response => response ? writeResponseToNodeResponse(response, res) : next())
    .catch(next);
});

if (isMainModule(import.meta.url)) {
  const port = Number(process.env['PORT'] ?? 4200);
  app.listen(port, '0.0.0.0', () => console.log('Angular SSR listening on port ' + port));
}

export const reqHandler = createNodeRequestHandler(app);