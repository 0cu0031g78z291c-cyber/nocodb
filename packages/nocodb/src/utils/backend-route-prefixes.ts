// Backend route prefixes — bare paths for Express app.use() prefix matching.
// Used by app.module.ts forRoutes() which registers via Express app.use(),
// where '/api' matches '/api', '/api/', '/api/v1/...' etc.
export const backendRoutePrefixes = [
  '/api',
  '/sso',
  '/auth',
  '/download',
  '/dl',
  '/dltemp',
  '/p',
  '/data',
  '/internal',
  '/jobs',
  '/.well-known',
];

// NestJS 11 uses path-to-regexp v8 syntax. A braced wildcard matches both
// the prefix itself and any nested path (for example, /api and /api/v1/...).
export const backendRouteExcludePatterns = [
  ...backendRoutePrefixes.map((p) => p + '/{*path}'),
  // /nc is a frontend route prefix (/nc/{baseId}, /nc/integrations, /nc/feed, etc.)
  // but old-datas controller has API endpoints at /nc/:baseId/api/v1/... — exclude only those.
  '/nc/:baseId/api/v1/{*path}',
  // The per-app MCP endpoint. Not under any backend prefix, so without this the
  // GUI middleware answers `POST /mcp` on an app origin with the console SPA
  // shell.
  '/mcp',
  // Discovery-mode MCP: a GET must reach the controller's 405, not the SPA shell.
  '/mcp-discovery',
  '/mcp-discovery/:mcpTokenId',
];
