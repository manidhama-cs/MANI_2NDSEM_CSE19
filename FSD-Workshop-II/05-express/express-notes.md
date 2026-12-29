# Express notes

- Routes connect an HTTP method and path to a handler.
- `express.json()` parses incoming JSON request bodies.
- Middleware runs in registration order.
- Call `next()` to continue the middleware chain.
- Error middleware has four parameters: `(err, req, res, next)`.
