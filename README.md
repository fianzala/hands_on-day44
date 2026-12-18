# hands_on-day44

A small Express.js project with a health check and a products route.

## Requirements

- Node.js
- npm

## Setup

Install the dependencies:

```bash
npm install
```

Optionally, create a `.env` file to configure the port:

```env
PORT=3000
```

## Run

```bash
node index.js
```

The server listens on port `3000` by default, or on the port set in `.env`.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Returns a greeting. |
| GET | `/health` | Returns service status, uptime, and timestamp as JSON. |
| GET | `/products` | Products endpoint. |

## License

This project is licensed under the ISC License. See [LICENSE](LICENSE).
