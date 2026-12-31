import express from 'express';

export function service() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: false }));
  return app;
}

export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

export function finish(app) {
  app.use((req, res) => res.status(404).json({ error: 'Endpoint not found' }));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status || (['ValidationError', 'CastError'].includes(error.name) ? 400 : 500);
    if (status >= 500) console.error(error);
    res.status(status).json({ error: status >= 500 ? 'The operation failed.' : error.message });
  });
}

export function listen(app, port) {
  return app.listen(port, '127.0.0.1', () => console.log('API listening at http://127.0.0.1:' + port));
}
