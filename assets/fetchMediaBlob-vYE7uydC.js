import{y as c}from"./base-C2k2G_0y.js";import{t as a}from"./sourceTransportPaths-BZImEUdM.js";async function m(o,e=c().getCurrentSourceRuntime().transport,t){const r=a(o);return t&&e.capabilities.streamedResponses&&e.fetchStream?(await e.fetchStream(r,{signal:t})).blob():t?e.fetchBlob(r,t):e.fetchBlob(r)}export{m as f};
//# sourceMappingURL=fetchMediaBlob-vYE7uydC.js.map
