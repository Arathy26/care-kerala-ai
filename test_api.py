import tempfile, os, unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
import server


class Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.env = patch.dict(os.environ, CARE_DB=cls.tmp.name + "/test.db")
        cls.env.start()
        cls.db = patch.object(server, "DATABASE", os.getenv("CARE_TEST_POSTGRES"))
        cls.db.start()
        cls.client = TestClient(server.app)
        cls.client.__enter__()

    @classmethod
    def tearDownClass(cls):
        cls.client.__exit__(None, None, None)
        cls.db.stop()
        cls.env.stop()
        cls.tmp.cleanup()

    def test_directory(self):
        rows = self.client.get("/api/facilities").json()
        self.assertEqual(
            (
                len(rows),
                len({h["district"] for h in rows}),
                sum(bool(h.get("coords")) for h in rows),
                sum(h["kind"] == "lab" for h in rows),
            ),
            (54, 14, 36, 10),
        )
        self.assertIn(
            "dental",
            self.client.post("/api/suggest", json={"query": "Dentistry"}).json(),
        )

    def test_admin(self):
        c = self.client
        headers = {"Authorization": "Bearer " + server.ADMIN}
        row = c.get("/api/facilities").json()[0]
        item = dict(facility=row["id"], service="wheel", url="https://example.org/test")
        self.assertEqual(c.post("/api/admin", json=item).status_code, 403)
        self.assertEqual(
            c.post(
                "/api/admin",
                headers=headers,
                json={**item, "url": "http://example.org"},
            ).status_code,
            422,
        )
        self.assertIn(item, c.post("/api/admin", headers=headers, json=item).json())
        self.assertEqual(
            next(h for h in c.get("/api/facilities").json() if h["id"] == row["id"])[
                "services"
            ]["wheel"],
            item["url"],
        )
        self.assertEqual(
            c.post("/api/admin", headers=headers, json={**item, "url": None}).json(), []
        )

    def test_retrieval(self):
        q = {"query": "How can I get an outpatient appointment online?", "ml": True}
        r = self.client.post("/api/ask", json=q).json()
        self.assertEqual(r["answer"], server.DOCS["appointment"][4])
        self.assertTrue(server.supported(r))
        self.assertFalse(server.supported({**r, "answer": "Fabrication"}))
        with patch.object(server, "LLM", "https://example.org"), patch.object(
            server, "MODEL", "test"
        ), patch.object(server.httpx, "post") as m:
            for choice in ["appointment", "invented"]:
                m.return_value.json.return_value = {
                    "choices": [{"message": {"content": choice}}]
                }
                result = server.ask(server.Question(**q, generate=True))
                self.assertEqual(
                    result["topic"], choice if choice == "appointment" else None
                )

    def test_metrics(self):
        r = self.client.get("/api/benchmark").json()
        print({k: v for k, v in r.items() if k != "rows"})
        self.assertEqual(len(r["rows"]), 33)
        self.assertEqual(r["supported"], r["answered"])
        self.assertGreater(r["mrr"], 0.6)
