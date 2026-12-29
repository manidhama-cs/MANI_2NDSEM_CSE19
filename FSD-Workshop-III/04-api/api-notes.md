# API integration notes

- Use `fetch()` to make HTTP requests from browser JavaScript.
- Check `response.ok` before parsing a successful response.
- Parse JSON with `response.json()`.
- Show loading and error states in the interface.
- Avoid inserting API-provided strings with `innerHTML`; use text nodes.
