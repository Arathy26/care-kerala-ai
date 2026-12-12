# Care Kerala Plus

A bilingual React and FastAPI portfolio application for finding healthcare services in Kerala and navigating public portals. This is an independent educational prototype. It does not diagnose, book appointments or confirm current availability.

## Start on Windows

1. Extract the whole ZIP to a short path such as D:\CareKeralaPlus. Open the folder containing server.py in VS Code.
2. Use a new terminal. With Python 3.10 or 3.11 (64 bit) on PATH, run `.\Start-Windows.cmd`. Double-clicking that file also works.
3. First launch needs internet for Python packages. The full ZIP bundles model files. A source-only checkout downloads them from Hugging Face and verifies SHA-256. Leave this terminal running. Follow the printed local address if the browser does not open. Ctrl+C stops this app.

The launcher creates its own .venv, uses CPU inference and chooses an available loopback port. Keep the printed administrator token private. Using a static HTTP server instead provides only the directory preview. If pip fails, check Python with `python --version` and retry. For missing Windows runtime DLLs, check Microsoft's Visual C++ x64 redistributable installation.

On macOS or Linux, create and activate a Python virtual environment, then run

```sh
python -m pip install -r requirements.txt
python setup_model.py
python server.py
```

## Five-minute demo

- Search for **Thyroid profile Kochi**. Select **Require all selected services** to hide entries with missing evidence. Open details and follow a service link. Compare two or three facilities.
- Reset, open **Show map** and select a district. Click a marker, then its facility name. The OpenStreetMap background needs internet. Only the 36 published coordinate pairs are plotted.
- Try **Kozhikode public health lab**, **ആലുവയിൽ കണ്ണാശുപത്രി** or **Angamalyil physio undo?**. Confirm the applied filters. Unrecognized terms can be missed. Suggestions from the neural model require a click.
- Switch to മലയാളം before pressing the microphone for ml-IN speech input. English uses en-IN. Browser support and microphone permission are required. Speech recognition can send audio to the browser provider. Map tiles disclose the map area and network address to OpenStreetMap. Avoid entering personal or patient information.
- Open **Ask Care** and try **OP ticket engane edukkum?**. Follow the official source. Use **Search evaluation** at the bottom for results and failures.
- Open **Admin** with the current terminal token. Add only an HTTPS link explicitly documenting a service. Removing the override restores the original evidence. Public visitors can read entries. Only a token holder can edit service links. This is a shared administrator role without individual accounts or an audit trail. Overrides persist in directory.sqlite or Postgres.

## Data and retrieval

The directory is a limited snapshot of 44 hospitals and 10 public labs across 14 districts with 55 linked service entries. Missing evidence means unknown. The [Kerala DHS 2024–25 register](https://dhs.kerala.gov.in/wp-content/uploads/2025/04/List-of-Modern-Medicine-Institutions-2024-25.pdf) supplies coordinates and laboratory listings. Other service links and public portal guides are in content.mjs. The app does not check sites for live changes. Confirm details directly before travelling.

Unicode normalization, phrase rules and character TF-IDF handle English, Malayalam and Manglish. The directory filters by district, area and facility type, then ranks by number of requested services documented and total documented coverage. This is an evidence ranking, independent of medical quality. Semantic suggestions compare queries to bilingual service labels.

Ask Care uses normalized 384-dimensional MiniLM embeddings with masked mean pooling. It ranks 11 guides via their best matching variant. A lexical hint can reorder the top three. Low similarity can lead to abstention. The default path returns a written guide excerpt and source. It requires no paid key.

Optional constrained RAG uses an OpenAI-compatible chat completions endpoint. Set CARE_LLM_URL to the full endpoint, CARE_LLM_MODEL to the model ID and CARE_LLM_KEY if needed in the process environment before launch. The checkbox sends the question and three guide excerpts to that endpoint only when selected. The model may select one retrieved ID or abstain. The server renders only the selected excerpt, rejects unrecognized IDs and falls back to local retrieval on transport errors. Never put credentials in frontend files. Enable external models only for trusted users and providers.

## Evaluation and development

Run `python -m unittest -v test_api` and `node test.mjs`. The API tests use temporary SQLite by default. CARE_TEST_POSTGRES must point only to an empty disposable pgvector test database. The external model response is mocked in tests.

On 33 authored development questions, dense-only retrieval achieved Recall@3 of 27/33 and MRR of 0.779. 29 returned excerpts matched a cited guide verbatim and 4 abstained. This narrow faithfulness check cannot establish relevance, clinical correctness or source freshness. The keyword baseline matched 18/33 topics and browser search 32/33. The district directory example routes to facility results. These are development examples, not independent validation.

The prebuilt frontend is included. To change source data or UI with Node 20+ run

```sh
npm ci
node export.mjs
npx esbuild app.jsx --bundle --minify --outfile=public/app.js
node test.mjs
```

Restart the Python server after regenerating catalog.json. FastAPI docs are at /docs. SQLite stores directory records and edits with embeddings in memory. Setting DATABASE_URL enables PostgreSQL and pgvector cosine search. Use a dedicated database with the vector extension available.

## Containers and hosting

For Docker Compose, copy .env.example to .env and fill the two required values with separate random hex strings. Generate each with `python -c "import secrets; print(secrets.token_hex(32))"`. Run `docker compose up --build` and visit http://127.0.0.1:8000. This local Compose setup uses a named database volume. Stop with `docker compose down`. The Windows launcher reads environment variables directly and does not read .env.

The Dockerfile and render.yaml are deployment templates. Before deploying, provision managed PostgreSQL with vector enabled, supply DATABASE_URL as a secret and CARE_HOSTS as allowed hostnames separated by commas without schemes. Use a restricted database user, HTTPS, access controls, request limits, backups, a reviewed tile provider and a privacy review before public use. Protect admin and evaluation endpoints and any paid model endpoint. No hosted service or credentials are included.

## Credits

Quantized ONNX and tokenizer from [Xenova](https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2), derived from [sentence-transformers](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2). Model hashes are in setup_model.py. See licenses for Apache 2.0 and bundled frontend notices. Map data © OpenStreetMap contributors. Original AI-generated header illustration.
