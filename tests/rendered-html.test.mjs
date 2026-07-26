import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Krepis launch page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Krepis — Six ledgers\. One honest back office\.<\/title>/i,
  );
  assert.match(html, /Six ledgers\./);
  assert.match(html, /One honest/);
  assert.match(html, /Zygos/);
  assert.match(html, /Taxis/);
  assert.match(html, /Chreos/);
  assert.match(html, /Misthos/);
  assert.match(html, /Obolos/);
  assert.match(html, /Apotheke/);
  assert.match(html, /Morphe/);
  assert.match(html, /Apache 2\.0 planned/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});
