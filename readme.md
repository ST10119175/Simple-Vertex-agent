# Vertex AI RAG Agent

A lightweight Node.js app that connects to a Google Cloud Vertex AI Data Store and answers questions using Retrieval-Augmented Generation (RAG). You set up the data store once in the Google Cloud Console — Google handles scraping, embedding, and vector storage — and your code just sends questions and gets answers back.

---

## How it works

```
Data source (website / PDFs)
        ↓  scrape
   Data Store (Google Cloud)
        ↓  embed
   Vector Index (Vertex AI)
        ↑  retrieval
   Vertex AI Agent  ←──  your question (via Node.js)
        ↓
   LLM generates answer + citations
        ↓
   Back to your app
```

1. You ingest content into a Vertex AI Data Store (done once, in the console)
2. Your Node.js app sends a user question to the Vertex AI Search API
3. Vertex embeds the question, retrieves the top matching chunks
4. The LLM generates a grounded answer with citations
5. The answer is returned to your app

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Google Cloud](https://cloud.google.com/) account with billing enabled
- The [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) installed locally
- A Vertex AI Data Store already created (see setup below)

---

## Google Cloud Setup (one-time)

Before running any code, you need a Data Store set up in Google Cloud.

1. Go to [Vertex AI Agent Builder](https://console.cloud.google.com/gen-app-builder) in the GCP Console
2. Click **Data Stores → Create**
3. Choose your source type:
   - **Website** — enter a URL and Google will crawl it
   - **Cloud Storage** — point to a GCS bucket with PDFs or documents
4. Wait for indexing to complete (can take a few minutes)
5. Note your **Project ID** and **Data Store ID** — you will need these for your `.env` file

---

## Project Structure

```
my-vertex-agent/
├── .env                  ← your secret config (never commit this)
├── .gitignore
├── package.json
├── src/
│   └── agentService.js   ← core logic: sends questions to Vertex AI
└── index.js              ← entry point to run the app
```

---

## Installation

```bash
# Clone or create the project folder
mkdir my-vertex-agent && cd my-vertex-agent

# Install dependencies
npm install @google-cloud/discoveryengine dotenv
```

---

## Configuration

Create a `.env` file in the project root:

```env
PROJECT_ID="your-gcp-project-id"
LOCATION="global"
DATA_STORE_ID="your-data-store-id"
```

> `LOCATION` is typically `global`, but may be `us` or `eu` depending on where you created your data store.

Make sure `.env` and `node_modules` are in your `.gitignore`:

```
node_modules
.env
```

---

## Usage

### Authenticate with Google Cloud

```bash
gcloud auth application-default login

or 

& "C:\Users\user\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" auth application-default login

```

This opens a browser window. Log in with the Google account that has access to your GCP project.

### Run the app

```bash
node index.js
```

You should see output like:

```
Question: What are the main topics covered in the documents?

Answer:
The documents cover three main areas: ...

Sources used:
  1. https://yoursite.com/page-one
  2. https://yoursite.com/page-two
```

---

## Code Overview

### `src/agentService.js`

The core logic. Initialises the Discovery Engine client, builds the request, calls the Vertex AI Search API, and returns the generated answer with citations.

```js
const { answer, citations } = await askAgent("Your question here");
```

**Key options in the request:**

| Option | Default | Description |
|---|---|---|
| `summaryResultCount` | `5` | Number of chunks used to generate the answer |
| `includeCitations` | `true` | Whether to return source references |

### `index.js`

The entry point. Imports `askAgent`, passes a hardcoded question, and prints the result. Replace the question string to test different queries.

---

## Next Steps

Once the basic flow is working, some natural extensions:

- **Wrap in an Express API** — expose `askAgent` as a POST endpoint so a frontend can call it
- **Add a chat loop** — use `readline` to accept questions interactively in the terminal
- **Stream responses** — Vertex AI supports streaming; useful for long answers
- **Surface citations in the UI** — the `citations` array includes URIs and titles you can link to

---

## Troubleshooting

**`Error: Could not load the default credentials`**
Run `gcloud auth application-default login` and try again.

**`Error: 404 Data store not found`**
Double-check your `DATA_STORE_ID` and `PROJECT_ID` in `.env`. Make sure the data store finished indexing in the console.

**Answer is empty or unhelpful**
The data store may not have indexed enough content yet, or the question doesn't match the indexed material. Try a question that closely matches the language in your source documents.

---

## Dependencies

| Package | Purpose |
|---|---|
| `@google-cloud/discoveryengine` | Official Google Cloud SDK for Vertex AI Search |
| `dotenv` | Loads `.env` config into `process.env` |

---

## License

MIT