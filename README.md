Care Kerala Plus
Find healthcare services in Kerala and navigate public health portals in English, മലയാളം and Manglish.

A search for Thyroid profile Kochi asks two questions. Which facilities are in Kochi? Which ones actually list that test? Care Kerala Plus keeps the source for each service visible, so users can check the evidence before they travel.

Quick start · Try it · Architecture · Evaluation · Development
Directory coverage	Service evidence	Map coverage	Public service guides
44 hospitals and 10 public labs across 14 districts	55 documented facility–service pairs	36 facilities with published coordinates	11 guides in Malayalam and English


Scope
This independent portfolio project helps people find services and official information. Directory entries are a snapshot. Confirm availability, fees and opening hours with the facility. The application does not diagnose conditions or book appointments.

Quick start
The default setup runs on a CPU with SQLite and a local multilingual model. No paid API key, GPU or Node.js installation is required to run the prebuilt application.
Windows
Install 64-bit Python 3.10 or 3.11 and Git. Open PowerShell and run the following commands.
git clone https://github.com/Arathy26/care-kerala-ai.git
cd care-kerala-ai
.\Start-Windows.cmd
If you already have the project open in VS Code, run only the last command from the folder containing server.py.

The launcher creates a private virtual environment, installs dependencies, downloads missing model files and verifies their SHA-256 hashes. The first run needs internet access. The browser opens on an available local port. If it does not open, use the URL printed in the terminal. Press Ctrl+C to stop the server.
macOS and Linux
git clone https://github.com/Arathy26/care-kerala-ai.git
cd care-kerala-ai
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python setup_model.py
python server.py
Try it
Where	What to enter	What to check
Find care	Thyroid profile Kochi	Open a facility and follow the source for the test.
Find care	ആലുവയിൽ കണ്ണാശുപത്രി	Check the location and eye-care filters for Aluva.
Find care	Angamalyil physio undo?	See how Malayalam typed in Latin letters maps to a location and service.
Find care	Kozhikode public health lab	Inspect public laboratory listings in the district.
Ask Care	OP ticket engane edukkum?	Read the outpatient booking guide and open its official source.
Ask Care	പാസ്‌വേഡ് മറന്നു	Find the password recovery guide.


Compare facilities
Select two or three results and choose Compare. A documented service links to the page supporting that claim. Unknown means the reviewed sources did not establish availability. Enable Require all selected services to hide incomplete matches.

Select Show map to explore entries with published coordinates. A facility without coordinates remains available in the list.
Use voice search
Switch the interface to മലയാളം for Malayalam speech input or English for Indian English. Select the microphone and allow access in a supported browser. Typed search remains available without microphone access.
Architecture
The app uses two search paths. Find care matches a request against structured facility records. Ask Care retrieves a cited passage from a collection of public service guides.
```mermaid
flowchart TD
    UI[React interface] --> F[Find care]
    UI --> A[Ask Care]
    F --> P[Parse locations and services]
    F --> S[Optional MiniLM service suggestions]
    S -->|User selects a filter| P
    P --> R[Rank by documented service coverage]
    DB[(Facility records and source links)] --> R
    R --> V[Directory, comparison and map]
    A --> E[Encode question with MiniLM]
    E --> K[Retrieve three candidate guides]
    K --> L[Local selection]
    K -->|Opt in| M[External model selects a guide ID]
    L --> O[Cited excerpt or no supported answer]
    M --> O
```
Facility matching
[engine.mjs](engine.mjs) combines Unicode normalization, phrase matching and character-level TF-IDF to recognize service names, locations and spelling variations. When available, semantic suggestions let the user choose a related service.

Results are ranked first by the number of requested services with supporting evidence, then by overall documented coverage. This ranking measures documentation, not clinical quality.
Multilingual guide retrieval
[server.py](server.py) runs a quantized multilingual MiniLM model through ONNX Runtime. It applies masked mean pooling and normalization to produce 384-dimensional embeddings. Each guide is represented by English, Malayalam and alias-based variants. The highest similarity across variants determines the guide's initial rank.

A browser-supplied topic hint can reorder the top three candidates. Without a matching hint, local retrieval abstains when the highest similarity is below 0.46. Returned answers use authored passages with source links.
Optional language model
With an OpenAI-compatible endpoint configured, users can opt into model-assisted selection. The endpoint receives the question and three candidate guides. It can select one candidate ID or abstain. The server rejects unknown IDs and displays the selected guide text. A transport failure falls back to local retrieval.
Evaluation
The development set contains 33 questions covering 11 service topics in English, Malayalam and Manglish. Open Search evaluation in the footer to inspect individual rankings and missed queries.
Browser topic matching
Query language	English keyword baseline	Multilingual matching
English	10/11	11/11
Malayalam	0/11	11/11
Manglish	8/11	10/11
Total	18/33	32/33


The largest improvement came from Malayalam queries. One Manglish directory request routed to facility results instead of the expected guide.
Dense retrieval
Metric	Result	Interpretation
Recall@3	27/33 (81.8%)	The intended guide appeared among the top three candidates.
Mean reciprocal rank	0.779	Higher scores reward placing the intended guide closer to first.
Abstentions	4/33	The dense-only evaluation withheld an answer below the cutoff.
Verbatim source match	29/29 returned excerpts	Each returned passage matched the text of a cited guide.


The two tables measure different components. A source match verifies that an excerpt was copied correctly. It cannot establish whether the guide answered the question or whether its information is current. These authored examples overlap with the development vocabulary and do not measure performance on independent user queries.
Technology and source map
Component	Implementation
Interface	[React dashboard](app.jsx), [map, speech and assistant components](tools.jsx), Leaflet and OpenStreetMap
Search and data	[Query parser](engine.mjs), [curated sources and guides](content.mjs), [catalog export](export.mjs)
API and inference	[Python and FastAPI](server.py), ONNX Runtime, NumPy and [model verification](setup_model.py)
Storage	SQLite with in-memory vector search by default, optional PostgreSQL with pgvector
Evaluation	[Development queries](evaluation.mjs), [browser search tests](test.mjs), [API tests](test_api.py)
Deployment	Dockerfile, [Docker Compose](compose.yaml), [Render template](render.yaml)


Development
Run tests
From the project root in Windows PowerShell, after the first launch, run the following commands. The JavaScript checks require Node.js.
.\.venv\Scripts\python.exe -m unittest -v test_api
node test.mjs
The API tests use a temporary SQLite database and mock the external language model. Set CARE_TEST_POSTGRES only when using an empty, disposable pgvector test database.
Edit the catalog or frontend
With Node.js 20 or later, edit the source records in [content.mjs](content.mjs). Include an official source for each facility–service claim. Regenerate the backend catalog and browser bundle together, then restart the server.
npm ci
node export.mjs
npx esbuild app.jsx --bundle --minify --outfile=public/app.js
node test.mjs
Explore the API
Append /docs to the local address printed by the launcher to open FastAPI's interactive documentation.
Method	Route	Purpose
GET	/api/status	Check the model, storage backend and optional generation configuration
GET	/api/facilities	Retrieve directory entries with saved evidence overrides
POST	/api/suggest	Suggest semantically related service filters
POST	/api/ask	Retrieve a guide and its source
GET	/api/benchmark	Run the dense retrieval evaluation
GET, POST	/api/admin	Read or update service evidence with an administrator token


Configure optional services
Environment variable	Purpose
DATABASE_URL	PostgreSQL connection string for a database with the vector extension available
CARE_ADMIN_TOKEN	Private administrator token of at least 16 characters. A temporary token is generated when omitted.
CARE_LLM_URL	Full chat completions endpoint
CARE_LLM_MODEL	Model identifier for the configured endpoint
CARE_LLM_KEY	Provider credential when required
CARE_HOSTS	Comma-separated allowed hostnames without URL schemes


The Windows launcher reads process environment variables. Docker Compose uses a local .env file. Keep credentials out of source control, screenshots and frontend code.
<details>
<summary>Run with Docker Compose and pgvector</summary>
Copy .env.example to .env. Set POSTGRES_PASSWORD and CARE_ADMIN_TOKEN to separate random hexadecimal values. Generate each value locally with python -c "import secrets; print(secrets.token_hex(32))".
docker compose up --build
Visit the local dashboard. Run docker compose down to stop the containers. Database records remain in the named volume.
</details>Data sources and privacy
- The Kerala Directorate of Health Services register, 2024–25 supplies public facility coordinates and laboratory listings. Individual service and guide links are recorded in [content.mjs](content.mjs).
- The Admin panel uses a shared token to manage evidence links. Removing an override restores the original catalog entry. The prototype does not provide individual administrator accounts or an audit trail.
- Avoid entering patient details. Browser speech recognition may send audio to a speech provider. Map tiles disclose the requested map area to OpenStreetMap. Optional model-assisted selection sends the question and retrieved guides to the configured endpoint.
- Before any public deployment, review access controls, rate limits, data handling, backups and map tile usage. The repository contains deployment templates.
Credits
Built by Arathy Rajeev.
