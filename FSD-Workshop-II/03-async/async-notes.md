# Async notes

- A promise represents a future result or failure.
- `then()` handles a fulfilled promise; `catch()` handles rejection.
- An `async` function always returns a promise.
- `await` pauses that async function until the promise settles.
- Handle network failures and check `response.ok`; fetch does not reject for HTTP 404/500 responses.
