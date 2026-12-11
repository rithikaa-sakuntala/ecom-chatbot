# Morrow House support chat demo

A responsive ecommerce storefront prototype with an embedded customer-support chat. The chat uses local, deterministic demo replies and does not connect to an AI provider, account system, or order database.

## Requirements

- Node.js 22.12 or later (Vite also supports Node.js 20.19 or later)
- npm

## Develop

```sh
cd support-chatbot
npm install
npm run api:dev
```

In a second terminal, from `support-chatbot/`, run:

```sh
npm run dev
```

Vite proxies `/api` requests to the local support server on port 3000.

## Check and build

```sh
npm test
npm run lint
npm run build
npm run test:e2e
```

`npm run test:e2e` builds the app, starts its local server on port 3000, runs the Cypress JavaScript specs headlessly, and stops the server afterward. The E2E tests use only the local app and its `/api/chat` endpoint.

## Start the built app

```sh
npm run build
npm start
```

The server listens on `PORT`, defaulting to `3000`, and serves the built storefront plus `POST /api/chat`.

## Before using real store content

Shipping times and return terms in the responses are explicitly sample values. Replace them with approved store policies. Order lookup, customer records, chat persistence, and external AI are not implemented.
