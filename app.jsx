import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  HeartPulse,
  Search,
  MapPin,
  ArrowUpRight,
  Check,
  Plus,
  X,
  SlidersHorizontal,
  Building2,
  ArrowRight,
  Languages,
  BookOpen,
  ArrowLeftRight,
  ChevronDown,
  BarChart3,
} from "lucide-react";
import {
  Suggest,
  Voice,
  MapView,
  Assistant,
  Admin,
  Metrics,
  api,
} from "./tools.jsx";
import {
  hospitals,
  places,
  serviceNames,
  docs,
  districts,
} from "./content.mjs";
import { matchHospitals, interpret } from "./engine.mjs";
import { evaluate } from "./evaluation.mjs";

const empty = {
  district: "",
  kind: "",
  area: "",
  facility: "",
  services: [],
  topic: "",
  fuzzy: [],
  strict: false,
};
const columnNames = ["English", "മലയാളം", "Manglish"];
const results = evaluate();
function Source({ url, children }) {
  return (
    <a target="_blank" rel="noopener noreferrer" href={url}>
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
function Dialog({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Evaluation({ info }) {
  return (
    <>
      {info && <Metrics />}
      <p>
        Eleven service questions in three language forms. The baseline matches
        English keywords. The multilingual system combines phrase detection with
        TF-IDF character matching. Results are computed in your browser.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Query language</th>
              <th>English baseline</th>
              <th>Multilingual</th>
            </tr>
          </thead>
          <tbody>
            {columnNames.map((language) => {
              const rows = results.filter((r) => r.language === language);
              return (
                <tr key={language}>
                  <th>{language}</th>
                  <td>
                    {rows.filter((r) => r.baseline === r.expected).length} /{" "}
                    {rows.length}
                  </td>
                  <td>
                    {rows.filter((r) => r.result === r.expected).length} /{" "}
                    {rows.length}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        These are authored development examples. They measure whether the first
        topic matches the expected topic. They do not estimate accuracy on
        independent users or medical questions.
      </p>
      <details>
        <summary>Inspect all 33 queries</summary>
        {results.map((r) => (
          <p key={r.query}>
            {r.query}
            <br />
            <small>
              Expected {r.expected} · Baseline {r.baseline || "—"} ·
              Multilingual {r.result || "—"}
            </small>
          </p>
        ))}
      </details>
    </>
  );
}
function App() {
  const [catalog, setCatalog] = useState(hospitals),
    [info, setInfo] = useState(null),
    [map, setMap] = useState(false);
  const [submitted, setSubmitted] = useState("");
  const [sort, setSort] = useState("coverage");
  const reload = () => api("facilities").then(setCatalog);
  useEffect(() => {
    if (location.protocol !== "file:")
      api("status")
        .then(setInfo)
        .then(reload)
        .catch(() => setInfo(null));
  }, []);
  const [filtersVisible, showFilters] = useState(false);
  const [ml, setMl] = useState(false),
    [query, setQuery] = useState(""),
    [filters, setFilters] = useState(empty),
    [tab, setTab] = useState("find"),
    [picked, setPicked] = useState([]),
    [modal, setModal] = useState("");
  const text = (en, mal) => (ml ? mal : en);
  const label = (k) => serviceNames[k][Number(ml)];
  const selected = picked.map((id) => catalog.find((h) => h.id === id));
  const rows =
    filters.unknown || filters.unsupported
      ? []
      : matchHospitals(filters, catalog);
  if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
  const areas = [
    ...new Set(
      catalog
        .filter((h) => !filters.district || h.district === filters.district)
        .map((h) => h.area),
    ),
  ].sort();
  const matched = docs.find((d) => d[0] === filters.topic);
  const featured = matched ? [matched] : docs;
  const subject = catalog.find((h) => h.id === filters.facility);
  const detail = catalog.find((h) => h.id === modal);
  const noEvidence = text("Unknown in reviewed sources", "രേഖകളിൽ വ്യക്തതയില്ല");
  const allServices = Object.keys(serviceNames);
  function changeTab(next) {
    setTab(next);
    setQuery("");
    setFilters(empty);
  }
  function search(q) {
    showFilters(false);
    setQuery(q);
    setSubmitted(q);
    const parsed = interpret(q);
    setFilters({ ...empty, ...parsed });
    setTab(parsed.topic ? "guide" : parsed.unknown ? tab : "find");
  }
  function patch(items) {
    setFilters((prev) => ({
      ...prev,
      ...items,
      limits: false,
      unknown: false,
      unsupported: false,
      fuzzy: [],
    }));
    setQuery("");
  }
  function toggle(key) {
    const keys = filters.services;
    patch({
      services: keys.includes(key)
        ? keys.filter((k) => k !== key)
        : [...keys, key],
    });
  }
  function choose(id) {
    setPicked((list) =>
      list.includes(id)
        ? list.filter((k) => k !== id)
        : list.length < 3
          ? [...list, id]
          : list,
    );
  }
  const examples =
    tab === "find"
      ? [
          "Thyroid profile Kochi",
          "ആലുവയിൽ കണ്ണാശുപത്രി",
          "Kozhikode public health lab",
        ]
      : ["Book an appointment", "പാസ്‌വേഡ് മറന്നു", "Karunya counter evide?"];
  const unknown = filters.unknown || filters.unsupported;
  return (
    <>
      <header>
        <div className="wrap nav">
          <button className="logo" onClick={() => changeTab("find")}>
            <HeartPulse size={29} strokeWidth={2.3} />
            Care Kerala
          </button>
          <nav>
            {[
              ["find", text("Find care", "ചികിത്സ തേടാം")],
              ["guide", text("Health guides", "ആരോഗ്യ വിവരങ്ങൾ")],
            ].map(([id, name]) => (
              <button
                key={id}
                className={tab === id ? "on" : ""}
                onClick={() => changeTab(id)}
              >
                {name}
              </button>
            ))}
          </nav>
          {info && (
            <button className="ask" onClick={() => setModal("assistant")}>
              {text("Ask Care", "ചോദിക്കൂ")}
            </button>
          )}
          <button
            className="lang"
            onClick={() => {
              setMl(!ml);
              document.documentElement.lang = ml ? "en" : "ml";
            }}
          >
            <Languages size={17} />
            {text("മലയാളം", "English")}
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <div className="scope">
            <MapPin size={15} />
            {tab === "find"
              ? text("Kerala · 14 districts", "കേരളം · 14 ജില്ലകൾ")
              : text("Kerala public services", "കേരളത്തിലെ പൊതുസേവനങ്ങൾ")}
          </div>
          <h1>
            {tab === "find"
              ? text("Find care in Kerala", "കേരളത്തിൽ ചികിത്സ തേടാം")
              : text("Navigate health services", "ആരോഗ്യ സേവനങ്ങൾ അറിയാം")}
          </h1>
          <p>
            {text(
              "Search in English, മലയാളം or Manglish.",
              "ഇംഗ്ലീഷ്, മലയാളം, മംഗ്ലീഷ് എന്നിവയിൽ തിരയാം.",
            )}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
          >
            <Search size={20} />
            <input
              type="search"
              aria-label="Search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (!e.target.value) setFilters(empty);
              }}
              placeholder={
                tab === "find"
                  ? text(
                      "Search hospitals, places or services",
                      "ആശുപത്രി, സ്ഥലം, സേവനം",
                    )
                  : text(
                      "Ask about booking, UHID, KASP…",
                      "ഒപി ബുക്കിംഗ്, യുഎച്ച്ഐഡി, കാസ്പ്…",
                    )
              }
            />
            <Voice ml={ml} onQuery={search} />
            <button className="primary">
              {text("Search", "തിരയുക")}
              <ArrowRight size={17} />
            </button>
          </form>
          <small>
            {text(
              "Voice search may send audio to your browser’s speech service. Avoid personal details.",
              "ശബ്ദം ബ്രൗസറിന്റെ സേവനത്തിലേക്ക് അയച്ചേക്കാം. സ്വകാര്യ വിവരങ്ങൾ ഒഴിവാക്കുക.",
            )}
          </small>
          <div className="examples">
            {examples.map((q) => (
              <button key={q} onClick={() => search(q)}>
                {q}
              </button>
            ))}
          </div>
        </div>
        {tab === "find" ? (
          <div className="directory">
            <button
              className="mobileFilters"
              onClick={() => showFilters(!filtersVisible)}
              aria-expanded={filtersVisible}
            >
              <SlidersHorizontal size={16} />
              {text("Filters", "ഫിൽട്ടറുകൾ")} ·{" "}
              {filters.area || text("All locations", "എല്ലാ സ്ഥലങ്ങളും")}{" "}
              <ChevronDown size={15} />
            </button>
            <aside className={filtersVisible ? "expanded" : ""}>
              <div className="row">
                <h3>
                  <SlidersHorizontal size={17} />
                  {text("Filters", "ഫിൽട്ടറുകൾ")}
                </h3>
                <button className="link" onClick={() => changeTab("find")}>
                  {text("Reset", "മായ്ക്കുക")}
                </button>
              </div>
              <label className="field">
                {text("District", "ജില്ല")}
                <select
                  aria-label="District"
                  value={filters.district}
                  onChange={(e) =>
                    patch({ district: e.target.value, area: "", facility: "" })
                  }
                >
                  <option value="">
                    {text("All districts", "എല്ലാ ജില്ലകളും")}
                  </option>
                  {Object.entries(districts).map(([key, name]) => (
                    <option value={key} key={key}>
                      {ml ? name : key}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                {text("Facility type", "സ്ഥാപനം")}
                <select
                  aria-label="Facility type"
                  value={filters.kind}
                  onChange={(e) =>
                    patch({ kind: e.target.value, facility: "" })
                  }
                >
                  <option value="">{text("All facilities", "എല്ലാം")}</option>
                  <option value="hospital">{text("Hospital", "ആശുപത്രി")}</option>
                  <option value="lab">
                    {text("Public health lab", "പൊതുജനാരോഗ്യ ലാബ്")}
                  </option>
                </select>
              </label>
              <label className="field">
                {text("Location", "സ്ഥലം")}
                <select
                  value={filters.area}
                  onChange={(e) =>
                    patch({ area: e.target.value, facility: "" })
                  }
                >
                  <option value="">
                    {text("All locations", "എല്ലാ സ്ഥലങ്ങളും")}
                  </option>
                  {areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <details open>
                <summary>
                  {text("Services", "സേവനങ്ങൾ")}
                  <ChevronDown size={16} />
                </summary>
                {allServices.map((k) => (
                  <label key={k}>
                    <input
                      type="checkbox"
                      checked={filters.services.includes(k)}
                      onChange={() => toggle(k)}
                    />
                    {label(k)}
                  </label>
                ))}
              </details>
              <label className="strict">
                <input
                  type="checkbox"
                  checked={filters.strict}
                  onChange={(e) => patch({ strict: e.target.checked })}
                />
                {text(
                  "Require all selected services",
                  "തിരഞ്ഞെടുത്ത എല്ലാ സേവനങ്ങളും വേണം",
                )}
              </label>
            </aside>
            <div className="list">
              <div className="row title">
                <h2>
                  {text("Facilities", "സ്ഥാപനങ്ങൾ")} <small>{rows.length}</small>
                </h2>
                <button
                  className="compare"
                  disabled={picked.length < 2}
                  onClick={() => setModal("compare")}
                >
                  <ArrowLeftRight size={16} />
                  {text("Compare", "താരതമ്യം")} ({picked.length})
                </button>
              </div>
              <div className="row options">
                <select
                  aria-label="Sort results"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="coverage">
                    {text("Service match", "സേവനങ്ങളുടെ പൊരുത്തം")}
                  </option>
                  <option value="name">{text("Name A–Z", "പേര് A–Z")}</option>
                </select>
                <button className="link" onClick={() => setMap(!map)}>
                  <MapPin size={16} />
                  {map
                    ? text("Hide map", "ഭൂപടം മറയ്ക്കുക")
                    : text("Show map", "ഭൂപടം കാണുക")}
                </button>
              </div>
              {map && <MapView rows={rows} text={text} open={setModal} />}
              {filters.limits && (
                <p className="limit">
                  {text(
                    "Only listed services are shown. Check prices, hours and current availability directly with the hospital.",
                    "സേവനങ്ങളുടെ പട്ടിക മാത്രം. നിരക്ക്, സമയം, ലഭ്യത എന്നിവ ആശുപത്രിയിൽ നേരിട്ട് അന്വേഷിക്കുക.",
                  )}
                </p>
              )}
              <p className="note">
                {text(
                  "Ranked by requested services, then documented coverage. Confirm availability directly.",
                  "താരതമ്യം ചെയ്യാൻ രണ്ടോ മൂന്നോ ആശുപത്രികൾ തിരഞ്ഞെടുക്കുക. സന്ദർശിക്കുന്നതിന് മുൻപ് സേവനങ്ങൾ ഉറപ്പാക്കുക.",
                )}
              </p>
              {picked.length > 0 && (
                <div className="chips">
                  {selected.map((h) => (
                    <button key={h.id} onClick={() => choose(h.id)}>
                      {h.name}
                      <X size={13} />
                    </button>
                  ))}
                </div>
              )}
              {!unknown && (
                <div className="chips">
                  {filters.district && (
                    <button onClick={() => patch({ district: "", area: "" })}>
                      {ml ? districts[filters.district] : filters.district}
                      <X size={14} />
                    </button>
                  )}
                  {filters.kind && (
                    <button onClick={() => patch({ kind: "" })}>
                      {filters.kind}
                      <X size={14} />
                    </button>
                  )}
                  {filters.area && (
                    <button onClick={() => patch({ area: "" })}>
                      {filters.area}
                      <X size={14} />
                    </button>
                  )}
                  {subject && (
                    <button onClick={() => patch({ facility: "" })}>
                      {subject.name}
                      <X size={14} />
                    </button>
                  )}
                  {filters.services.map((k) => (
                    <button key={k} onClick={() => toggle(k)}>
                      {label(k)}
                      <X size={14} />
                    </button>
                  ))}
                </div>
              )}
              {filters.fuzzy.length > 0 && (
                <p>
                  {text("Closest search term", "സമാനമായ പദം")} ·{" "}
                  {filters.fuzzy.join(", ")}
                </p>
              )}
              {info &&
                query === submitted &&
                query.trim().length > 1 &&
                !filters.services.length && (
                  <Suggest
                    q={query}
                    choose={toggle}
                    label={label}
                    text={text}
                  />
                )}
              {!rows.length && (
                <div className="empty">
                  <h3>
                    {filters.unsupported
                      ? text(
                          "Our directory covers Kerala · 14 districts",
                          "കേരളം · 14 ജില്ലകൾയിലെ വിവരങ്ങൾ മാത്രം",
                        )
                      : unknown
                        ? text(
                            "We couldn’t identify that search",
                            "ഈ തിരയൽ മനസ്സിലായില്ല",
                          )
                        : text(
                            "No documented match",
                            "രേഖപ്പെടുത്തിയ ഫലങ്ങൾ ലഭ്യമല്ല",
                          )}
                  </h3>
                  <p>
                    {text(
                      "Try a different location or service. A missing listing leaves availability unknown.",
                      "മറ്റൊരു സ്ഥലമോ സേവനമോ തിരയുക. രേഖകൾ ഇല്ലെങ്കിൽ ലഭ്യത വ്യക്തമല്ല.",
                    )}
                  </p>
                  <button className="primary" onClick={() => changeTab("find")}>
                    {text("See all facilities", "എല്ലാം കാണുക")}
                  </button>
                </div>
              )}
              {rows.map((h) => (
                <article key={h.id}>
                  <div className="cardtop">
                    <div className="symbol">
                      <Building2 size={23} />
                    </div>
                    <div>
                      <h3>{h.name}</h3>
                      <div className="place">
                        <MapPin size={14} />
                        {h.area} · {h.district}
                      </div>
                    </div>
                    <button
                      className={
                        "pick " + (picked.includes(h.id) ? "chosen" : "")
                      }
                      disabled={picked.length >= 3 && !picked.includes(h.id)}
                      onClick={() => choose(h.id)}
                    >
                      {picked.includes(h.id) ? (
                        <Check size={15} />
                      ) : (
                        <Plus size={15} />
                      )}
                      {picked.includes(h.id)
                        ? text("Selected", "തിരഞ്ഞെടുത്തു")
                        : text("Compare", "താരതമ്യം")}
                    </button>
                  </div>
                  {filters.services.length > 0 && (
                    <small>
                      {h.hits} / {filters.services.length}{" "}
                      {text(
                        "requested services documented",
                        "സേവനങ്ങൾക്ക് രേഖകളുണ്ട്",
                      )}
                    </small>
                  )}
                  <div className="tags">
                    {(filters.services.length
                      ? filters.services
                      : Object.keys(h.services).slice(0, 4)
                    ).map((k) =>
                      h.services[k] ? (
                        <span key={k}>
                          <Check size={13} />
                          {label(k)}
                        </span>
                      ) : (
                        <span key={k} className="unknown">
                          {label(k)} · {text("Unknown", "വ്യക്തമല്ല")}
                        </span>
                      ),
                    )}
                    {!filters.services.length &&
                      Object.keys(h.services).length > 4 && (
                        <button onClick={() => setModal(h.id)}>
                          +{Object.keys(h.services).length - 4}
                        </button>
                      )}
                    {!Object.keys(h.services).length &&
                      !filters.services.length && (
                        <small>
                          {text(
                            "Directory entry only · service details pending",
                            "ആശുപത്രിയുടെ വിവരങ്ങൾ മാത്രം",
                          )}
                        </small>
                      )}
                  </div>
                  <div className="cardfoot">
                    <Source url={h.source}>{text("Source", "ഉറവിടം")}</Source>
                    <button className="link" onClick={() => setModal(h.id)}>
                      {text("View details", "കൂടുതൽ അറിയാം")}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="guides">
            <div className="row title">
              <h2>
                {matched
                  ? text("Suggested guide", "നിർദേശിച്ച വിവരങ്ങൾ")
                  : text("Health guides", "ആരോഗ്യ വിവരങ്ങൾ")}
              </h2>
              <button className="link" onClick={() => changeTab("guide")}>
                {text("All guides", "എല്ലാം കാണുക")}
              </button>
            </div>
            {unknown && (
              <p className="empty">
                {text(
                  "No clear match. Browse the available topics below.",
                  "കൃത്യമായ ഫലം ലഭിച്ചില്ല. താഴെയുള്ള വിഷയങ്ങൾ നോക്കുക.",
                )}
              </p>
            )}
            <div className="guidegrid">
              {featured.map(([id, title, mal, en, translation, url]) => (
                <article key={id}>
                  <BookOpen size={21} />
                  <h3>{ml ? mal : title}</h3>
                  <p>{ml ? translation : en}</p>
                  <details open={!!matched}>
                    <summary>
                      {ml ? "English" : "മലയാളം"} <ChevronDown size={15} />
                    </summary>
                    <p>{ml ? en : translation}</p>
                  </details>
                  <Source url={url}>{new URL(url).hostname}</Source>
                </article>
              ))}
            </div>
          </div>
        )}
        <footer>
          {info && <button onClick={() => setModal("admin")}>Admin</button>}
          <span>
            {text(
              "Independent directory · Sources reviewed 12 Dec 2026",
              "സ്വതന്ത്ര ഡയറക്ടറി · ഉറവിട പരിശോധന 12 ഡിസംബർ 2026",
            )}
          </span>
          <button className="link" onClick={() => setModal("eval")}>
            <BarChart3 size={16} />
            {text("Search evaluation", "തിരയൽ വിലയിരുത്തൽ")}
          </button>
        </footer>
      </main>
      {detail && (
        <Dialog close={() => setModal("")} title={detail.name}>
          <p>
            {detail.area} · {detail.district}
          </p>
          <p>
            {text(
              "Select a listed service to inspect its source. Unknown means the reviewed pages did not establish availability.",
              "ഉറവിടം കാണാൻ സേവനം തിരഞ്ഞെടുക്കുക. വ്യക്തതയില്ലെങ്കിൽ പ്രസിദ്ധീകരിച്ച വിവരങ്ങളിൽ ലഭ്യത ഉറപ്പാക്കാനായിട്ടില്ല.",
            )}
          </p>
          {allServices.map((k) => (
            <div key={k} className="evidence">
              <b>{label(k)}</b>
              {detail.services[k] ? (
                <Source url={detail.services[k]}>
                  {text("Listed", "രേഖപ്പെടുത്തിയിട്ടുണ്ട്")}
                </Source>
              ) : (
                <small>{noEvidence}</small>
              )}
            </div>
          ))}
          {detail.coords && (
            <>
              <Source
                url={
                  "https://www.openstreetmap.org/?mlat=" +
                  detail.coords[0] +
                  "&mlon=" +
                  detail.coords[1] +
                  "#map=17/" +
                  detail.coords.join("/")
                }
              >
                OpenStreetMap
              </Source>
              <Source url={detail.geoSource}>DHS coordinates</Source>
            </>
          )}
          <Source url={detail.source}>
            {text("Facility page", "ആശുപത്രി പേജ്")}
          </Source>
        </Dialog>
      )}
      {modal === "compare" && (
        <Dialog
          close={() => setModal("")}
          title={text("Compare facilities", "ആശുപത്രികൾ താരതമ്യം ചെയ്യാം")}
        >
          <p>
            {text(
              "Open a listed service to verify it. Unknown means more information is needed.",
              "ഉറവിടം പരിശോധിക്കാൻ സേവനത്തിൽ ക്ലിക്ക് ചെയ്യുക. വ്യക്തതയില്ലെങ്കിൽ കൂടുതൽ വിവരങ്ങൾ തേടുക.",
            )}
          </p>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>{text("Service", "സേവനം")}</th>
                  {selected.map((h) => (
                    <th key={h.id}>
                      {h.name}
                      <br />
                      <small>{h.area}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allServices.map((k) => (
                  <tr key={k}>
                    <th>{label(k)}</th>
                    {selected.map((h) => (
                      <td key={h.id}>
                        {h.services[k] ? (
                          <Source url={h.services[k]}>
                            {text("Listed", "ഉണ്ട്")}
                          </Source>
                        ) : (
                          <small>{text("Unknown", "വ്യക്തമല്ല")}</small>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Dialog>
      )}
      {modal === "assistant" && (
        <Dialog close={() => setModal("")} title={text("Ask Care", "ചോദിക്കൂ")}>
          <Assistant {...{ text, info, ml }} />
        </Dialog>
      )}
      {modal === "admin" && (
        <Dialog close={() => setModal("")} title="Evidence manager">
          <Admin {...{ catalog, reload }} />
        </Dialog>
      )}
      {modal === "eval" && (
        <Dialog close={() => setModal("")} title="Search evaluation">
          <Evaluation info={info} />
        </Dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
