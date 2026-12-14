// Isolated frame. Only the parent has the authenticated runner connection.
// Load the original Grafana k6 1.8.0 modules after verifying their content.
const hashes = {
  live: [
    "MSK2pKfS1XmejEjB4/EA4bOv2rMIDuNfV5LUw5VQcoE=",
    "NC41CpjTrBq6HkYSXlxHLrYjmBkefR7CkOYjlwRxY7g=",
  ],
  report: [
    "KI0/uwI6Xl9aoNCJgVB4WqhcE4+wx4JV7BuvdaCApz0=",
    "crtWXJBAyV1nl74ZUDt4pY10woug2aM36Rqy2J26RDE=",
  ],
};
async function digest(text) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

function unpackReport(html) {
  // Only the embedded data and two pinned assets enter the frame.
  const js = html.match(
    /<script type="module" crossorigin>([\s\S]*?)<\/script>/,
  )?.[1];
  const css = html.match(
    /<style rel="stylesheet" crossorigin>([\s\S]*?)<\/style>/,
  )?.[1];
  const data = html.match(
    /<script id="data" [^>]*>([\sa-zA-Z0-9+/=]+)<\/script>/,
  )?.[1];
  if (!data || !js || !css) throw Error("Invalid k6 report");
  const node = document.createElement("script");
  node.type = "application/json; charset=utf-8; gzip; base64";
  node.id = "data";
  node.textContent = data;
  document.body.append(node);
  return { js, css };
}

function attachFeed(port) {
  // The dashboard uses sessionStorage for its UI preferences. A sandbox
  // has an opaque origin, so keep these preferences in the current frame.
  const preferences = new Map();
  Object.defineProperty(window, "sessionStorage", {
    value: {
      getItem: (key) => preferences.get(key) ?? null,
      setItem: (key, value) => preferences.set(key, String(value)),
      removeItem: (key) => preferences.delete(key),
    },
  });
  window.open = function (url) {
    if (url === "../report") port.postMessage("report");
    return null;
  };
  window.EventSource = class extends EventTarget {
    constructor() {
      super();
      port.onmessage = ({ data: events }) => {
        for (const [event, data] of events) {
          this.dispatchEvent(new MessageEvent(event, { data }));
        }
      };
      port.postMessage("ready");
    }
    close() {
      port.close();
    }
  };
}

async function init(event) {
  if (event.source !== parent || !event.ports.length || parent === window)
    return;
  window.removeEventListener("message", init);
  const port = event.ports[0];
  const fail = () => port.postMessage("error");
  window.addEventListener("error", fail);
  window.addEventListener("unhandledrejection", fail);
  try {
    const { report, assets } = event.data;
    const { js, css } = report ? unpackReport(report) : assets;
    const [scriptHash, styleHash] = hashes[report ? "report" : "live"];
    if ((await digest(js)) !== scriptHash || (await digest(css)) !== styleHash)
      throw Error("Unexpected k6 module");
    if (!report) attachFeed(port);
    const style = document.createElement("style");
    style.textContent = css;
    document.head.append(style);
    const module = document.createElement("script");
    module.type = "module";
    module.onerror = fail;
    module.textContent = js;
    document.head.append(module);
  } catch {
    fail();
  }
}
window.addEventListener("message", init);
