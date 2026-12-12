import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import { Mic, ArrowUpRight } from "lucide-react";
import { serviceNames } from "./content.mjs";
import { interpret } from "./engine.mjs";

export async function api(path, options) {
  const r = await fetch("/api/" + path, options);
  if (!r.ok)
    throw Error(
      r.status === 403
        ? "Check your administrator token."
        : "Could not complete the request. Check the local server and supplied values.",
    );
  return r.json();
}
export function Voice({ ml, onQuery }) {
  const mic = useRef();
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => () => mic.current?.abort(), []);
  function start() {
    if (listening) {
      mic.current?.abort();
      return;
    }
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {
      setMessage("Speech unavailable. Use Chrome or type a query.");
      return;
    }
    const recognition = new Speech();
    mic.current = recognition;
    recognition.lang = ml ? "ml-IN" : "en-IN";
    recognition.onresult = (e) => onQuery(e.results[0][0].transcript);
    recognition.onerror = (e) =>
      setMessage(e.error === "aborted" ? "" : "Voice · " + e.error);
    recognition.onend = () => setListening(false);
    setMessage("");
    try {
      recognition.start();
      setListening(true);
    } catch {
      setMessage("Microphone unavailable.");
    }
  }
  return (
    <div className="speech">
      <button
        type="button"
        title={
          ml
            ? "മലയാളത്തിൽ പറയുക"
            : "Voice search · switch interface for Malayalam"
        }
        aria-label="Voice search"
        onClick={start}
      >
        <Mic size={18} />
        {listening ? "Stop" : ""}
      </button>
      {message && (
        <button
          type="button"
          className="voiceError"
          onClick={() => setMessage("")}
        >
          {message} ×
        </button>
      )}
    </div>
  );
}

export function MapView({ rows, open, text }) {
  const host = useRef();
  const [failed, setFailed] = useState(false);
  const located = rows.filter((r) => r.coords);
  const identity = located.map((h) => h.id).join(",");
  useEffect(() => {
    if (!host.current || !located.length) return;
    const map = L.map(host.current, { scrollWheelZoom: false });
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 18,
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      },
    );
    tiles.on("tileerror", () => setFailed(true));
    tiles.addTo(map);
    for (const h of located) {
      const button = document.createElement("button");
      button.textContent = h.name + " ↗";
      button.onclick = () => open(h.id);
      L.circleMarker(h.coords, {
        radius: 7,
        color: "#fff",
        weight: 2,
        fillColor: "#007359",
        fillOpacity: 1,
      })
        .bindPopup(button)
        .addTo(map);
    }
    map.fitBounds(
      located.map((h) => h.coords),
      { padding: [24, 24], maxZoom: 15 },
    );
    return () => map.remove();
  }, [identity]);
  return (
    <div>
      <p className="note">
        {located.length} / {rows.length}{" "}
        {text("results have published coordinates.", "ഫലങ്ങൾക്ക് ഭൂപട വിവരങ്ങളുണ്ട്.")}
      </p>
      {located.length > 0 && <div className="map" ref={host} />}
      {failed && (
        <p>
          Some map tiles are unavailable. Check your connection or use the
          source links.
        </p>
      )}
    </div>
  );
}

export function Assistant({ ml, info, text }) {
  const [q, setQ] = useState(""),
    [result, setResult] = useState(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [generate, setGenerate] = useState(false);
  async function ask(query) {
    if (!query.trim() || busy) return;
    setBusy(true);
    setQ(query);
    setResult(null);
    setError("");
    try {
      const hint = interpret(query).topic;
      const r = await api("ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, ml, hint, generate }),
      });
      setResult(r);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="assist">
      <p>
        {text(
          "Ask about public services, appointments or eHealth accounts. Keep personal details out of your question.",
          "ഒപി ബുക്കിംഗ്, ഇഹെൽത്ത്, പൊതുസേവനങ്ങൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കാം. വ്യക്തിഗത വിവരങ്ങൾ നൽകേണ്ടതില്ല.",
        )}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        <input
          placeholder={text(
            "How can I get my eHealth card?",
            "ഇഹെൽത്ത് കാർഡ് എങ്ങനെ ലഭിക്കും?",
          )}
          required
          minLength="2"
          maxLength="400"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="primary" disabled={busy}>
          {busy ? "…" : text("Ask", "ചോദിക്കുക")}
        </button>
      </form>
      {info.generation && (
        <label>
          <input
            type="checkbox"
            checked={generate}
            onChange={(e) => setGenerate(e.target.checked)}
          />
          Use configured LLM · sends the question and retrieved guides to your
          model endpoint
        </label>
      )}
      <div className="chips">
        {[
          "OP ticket engane edukkum?",
          "പാസ്‌വേഡ് മറന്നു",
          "How can I link my phone?",
        ].map((s) => (
          <button disabled={busy} key={s} onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>
      {error && <p>{error}</p>}
      {result && (
        <article aria-live="polite">
          <small>{result.mode}</small>
          {result.answer ? (
            <>
              <h3>
                {
                  result.sources.find((d) => d[0] === result.topic)?.[
                    ml ? 2 : 1
                  ]
                }
              </h3>
              <p>{result.answer}</p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={result.sources.find((d) => d[0] === result.topic)[5]}
              >
                {text("Official source", "ഔദ്യോഗിക ഉറവിടം")}
                <ArrowUpRight size={16} />
              </a>
            </>
          ) : (
            <p>
              {text(
                "No supported answer found. Try a public service or portal question.",
                "മതിയായ വിവരം ലഭിച്ചില്ല. പൊതുസേവനങ്ങളെക്കുറിച്ച് ചോദിക്കുക.",
              )}
            </p>
          )}
        </article>
      )}
    </div>
  );
}

export function Admin({ catalog, reload }) {
  const [token, setToken] = useState(""),
    [items, setItems] = useState(null),
    [error, setError] = useState("");
  const [facility, setFacility] = useState(catalog[0].id),
    [service, setService] = useState("physio"),
    [url, setUrl] = useState("");
  async function submit(edit) {
    setError("");
    try {
      const list = await api("admin", {
        method: edit ? "POST" : "GET",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: edit ? JSON.stringify(edit) : undefined,
      });
      setItems(list);
      if (edit) {
        setUrl("");
        await reload();
      }
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="admin">
      {items === null ? (
        <>
          <p>
            Use the private token printed in the server terminal to manage
            evidence links.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <input
              type="password"
              placeholder="Administrator token"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <button className="primary">Sign in</button>
          </form>
        </>
      ) : (
        <>
          <p>
            Add an official source that explicitly lists the service at this
            facility. Removing an override restores the original entry.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit({ facility, service, url });
            }}
          >
            <select
              aria-label="Facility"
              value={facility}
              onChange={(e) => setFacility(e.target.value)}
            >
              {catalog.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
            <select
              aria-label="Service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {Object.entries(serviceNames).map(([id, n]) => (
                <option key={id} value={id}>
                  {n[0]}
                </option>
              ))}
            </select>
            <input
              type="url"
              required
              placeholder="https://… official evidence"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button className="primary">Save evidence</button>
          </form>
          <h3>Saved overrides ({items.length})</h3>
          {items.map((item) => (
            <p key={item.service + item.facility}>
              {catalog.find((h) => h.id === item.facility)?.name} ·{" "}
              {item.service}
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.url}
              </a>
              <button onClick={() => submit({ ...item, url: null })}>
                Remove override
              </button>
            </p>
          ))}
          <button
            onClick={() => {
              setToken("");
              setItems(null);
            }}
          >
            Sign out
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export function Metrics() {
  const [result, setResult] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api("benchmark")
      .then(setResult)
      .catch((e) => setError(e.message));
  }, []);
  if (!result) return <p>{error || "Evaluating multilingual MiniLM…"}</p>;
  return (
    <>
      <h3>Transformer retrieval · 33 development queries</h3>
      <p>
        Recall@3 {(result.recall3 * 100).toFixed(1)}% · Mean reciprocal rank{" "}
        {result.mrr.toFixed(3)}
      </p>
      <p>
        Recall@3 counts questions where the intended guide appears in the first
        three. MRR rewards ranking it closer to first. These scores evaluate
        dense retrieval alone.
      </p>
      <p>
        Extractive faithfulness check · {result.supported} of {result.answered}{" "}
        answers match a cited guide verbatim.{" "}
        {result.rows.length - result.answered} abstentions. This checks copying
        only. A copied guide can still be irrelevant or outdated.
      </p>
      <details>
        <summary>Inspect retrieval misses</summary>
        {result.rows
          .filter((r) => r.rank > 1)
          .map((r) => (
            <p key={r.query}>
              {r.query} · Expected {r.expected}, ranked {r.rank}. First result{" "}
              {r.first}.
            </p>
          ))}
      </details>
      <hr />
    </>
  );
}

export function Suggest({ q, choose, label, text }) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    let active = true;
    setItems(null);
    api("suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q.slice(0, 400) }),
    })
      .then((v) => {
        if (active) setItems(v);
      })
      .catch(() => {
        if (active) setItems([]);
      });
    return () => {
      active = false;
    };
  }, [q]);
  if (!items?.length) return null;
  return (
    <div className="chips">
      <small>
        {text(
          "Related search terms · choose a filter",
          "സമാനമായ പദങ്ങൾ തിരഞ്ഞെടുക്കുക",
        )}
      </small>
      {items.map((k) => (
        <button key={k} onClick={() => choose(k)}>
          {label(k)}
        </button>
      ))}
    </div>
  );
}
