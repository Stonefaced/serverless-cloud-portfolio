# Serverless Cloud Portfolio

A personal portfolio website with a live serverless visitor counter, built and deployed on Cloudflare's edge network.

- **Live Demo:** https://red-hall-8774.2505264.workers.dev/
- **Author:** Asish Kumar Patro ([GitHub](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FStonefaced) | [LinkedIn](https://www.google.com/search?q=https%3A%2F%2Flinkedin.com%2Fin%2Fasish-kumar-patro-36b8b02b8%2F))

## Architecture

When a visitor opens the site, the static frontend loads over HTTPS and sends a `POST` request to a serverless Worker API, which increments and persists the view count in Cloudflare Workers KV.

```text
Visitor Browser ──(HTTPS)──▶ Static Assets (index.html + style.css)
                                   │
                            JS fetch() POST
                                   ▼
                         Serverless Worker (worker.js)
                                   │
                             Read / +1 views
                                   ▼
                        Cloudflare Workers KV (VISITOR_KV)
```

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, JavaScript | Static portfolio page and `fetch()` API call |
| **Static Hosting** | Cloudflare Workers Static Assets | Serves `index.html` and `style.css` over HTTPS |
| **Serverless API** | Cloudflare Workers (`worker.js`) | Handles CORS, filters `/favicon.ico`, and updates count |
| **Database** | Cloudflare Workers KV | Key-value store persisting total `views` via `VISITOR_KV` |

## Project Structure

- `index.html` — Portfolio layout and client-side visitor counter script
- `style.css` — Responsive styling and card layout
- `worker.js` — Serverless function that reads, increments, and returns the visitor count as JSON

## Key Concepts Practiced

- **Stateless Compute vs. Stateful Storage:** `worker.js` runs on demand per request without retaining state, while `VISITOR_KV` persists the count across requests.
- **CORS & HTTP Methods:** Configured `Access-Control-Allow-Origin` headers and `OPTIONS` preflight handling so the frontend domain can communicate with the API Worker.
- **Edge-Case Filtering:** Ignored non-root browser requests (such as `/favicon.ico`) to prevent double-counting page loads.
