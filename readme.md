![vertex_rag_pipeline](https://github.com/user-attachments/assets/8040dd14-1599-4fb8-91f9-e2f45483aa99)# Vertex AI RAG Server

A production-ready Node.js Express server that connects to a Google Cloud Vertex AI Data Store and answers questions using Retrieval-Augmented Generation (RAG).

---

## How It Works

```
Data source (website / PDFs)
        ↓  scrape
   Data Store (Google Cloud)
        ↓  embed
   Vector Index (Vertex AI)
        ↑  retrieval
   Express Server  ←──  POST /api/search
        ↓
   LLM generates answer + citations
        ↓
   JSON response to client
```

![Uploa<svg width="100%" viewBox="0 0 680 520" role="img" xmlns="http://www.w3.org/2000/svg">
  <title style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">Vertex AI RAG pipeline</title>
  <desc style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">Flowchart showing data store ingestion, embedding, and agent query flow</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  <mask id="imagine-text-gaps-ltxpu4" maskUnits="userSpaceOnUse"><rect x="0" y="0" width="680" height="520" fill="white"/><rect x="154.3091278076172" y="14.666458129882812" width="371.6797790527344" height="18.166929244995117" fill="black" rx="2"/><rect x="199.6506805419922" y="296.66644287109375" width="279.8276672363281" height="18.166927337646484" fill="black" rx="2"/><rect x="61.02269744873047" y="56.02761459350586" width="88.26229095458984" height="21.944774627685547" fill="black" rx="2"/><rect x="39.52143478393555" y="75.44430541992188" width="131.4028778076172" height="19.11138916015625" fill="black" rx="2"/><rect x="165.91542053222656" y="50.72200012207031" width="47.83017349243164" height="19.11138916015625" fill="black" rx="2"/><rect x="241.37217712402344" y="56.02761459350586" width="77.56165313720703" height="21.944774627685547" fill="black" rx="2"/><rect x="222.60838317871094" y="75.44430541992188" width="115.83383178710938" height="19.11138916015625" fill="black" rx="2"/><rect x="345.4432067871094" y="50.72200012207031" width="49.21846008300781" height="19.11138916015625" fill="black" rx="2"/><rect x="417.7244567871094" y="56.02761459350586" width="93.82577514648438" height="21.944774627685547" fill="black" rx="2"/><rect x="399.2926940917969" y="75.44430541992188" width="133.07017517089844" height="19.11138916015625" fill="black" rx="2"/><rect x="235.2705078125" y="115.72200012207031" width="279.56365966796875" height="19.11138916015625" fill="black" rx="2"/><rect x="75.31307220458984" y="331.0276184082031" width="40.21857833862305" height="21.944774627685547" fill="black" rx="2"/><rect x="42.86933517456055" y="350.4443054199219" width="103.70724487304688" height="19.11138916015625" fill="black" rx="2"/><rect x="209.80482482910156" y="331.0276184082031" width="87.07221984863281" height="21.944774627685547" fill="black" rx="2"/><rect x="205.0603790283203" y="350.4443054199219" width="96.33052825927734" height="19.11138916015625" fill="black" rx="2"/><rect x="312.4544677734375" y="325.72198486328125" width="50.89527893066406" height="19.11138916015625" fill="black" rx="2"/><rect x="371.5381164550781" y="331.0276184082031" width="112.60324096679688" height="21.944774627685547" fill="black" rx="2"/><rect x="366.96337890625" y="350.4443054199219" width="121.72919464111328" height="19.11138916015625" fill="black" rx="2"/><rect x="570.2501220703125" y="331.0276184082031" width="37.49967384338379" height="21.944774627685547" fill="black" rx="2"/><rect x="532.5011596679688" y="350.4443054199219" width="112.88938903808594" height="19.11138916015625" fill="black" rx="2"/><rect x="257.1964416503906" y="433.72198486328125" width="165.72244262695312" height="19.11138916015625" fill="black" rx="2"/><rect x="439.9999694824219" y="200.7220001220703" width="55.774208068847656" height="19.11138916015625" fill="black" rx="2"/><rect x="67.99999237060547" y="476.7220153808594" width="81.03471374511719" height="19.11138916015625" fill="black" rx="2"/><rect x="167.05552673339844" y="476.7220153808594" width="86.41984558105469" height="19.11138916015625" fill="black" rx="2"/><rect x="285.0555419921875" y="476.7220153808594" width="80.0113525390625" height="19.11138916015625" fill="black" rx="2"/><rect x="403.0555114746094" y="476.7220153808594" width="65.56426620483398" height="19.11138916015625" fill="black" rx="2"/></mask></defs>

  <!-- PHASE LABELS -->
  <text x="340" y="28" text-anchor="middle" style="font-size:11px;fill:var(--color-text-tertiary);letter-spacing:0.08em;fill:rgb(156, 154, 146);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:11px;font-weight:400;text-anchor:middle;dominant-baseline:auto">INGESTION PHASE — happens once in Google Cloud Console</text>
  <text x="340" y="310" text-anchor="middle" style="font-size:11px;fill:var(--color-text-tertiary);letter-spacing:0.08em;fill:rgb(156, 154, 146);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:11px;font-weight:400;text-anchor:middle;dominant-baseline:auto">QUERY PHASE — your Node.js code does this</text>

  <!-- ── INGESTION ROW ── -->
  <!-- Web / docs source -->
  <g onclick="sendPrompt('What sources can I scrape into a Vertex AI data store?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="40" y="45" width="130" height="56" rx="8" stroke-width="0.5" style="fill:rgb(68, 68, 65);stroke:rgb(180, 178, 169);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="105" y="67" text-anchor="middle" dominant-baseline="central" style="fill:rgb(211, 209, 199);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">Data source</text>
    <text x="105" y="85" text-anchor="middle" dominant-baseline="central" style="fill:rgb(180, 178, 169);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Website / PDFs / docs</text>
  </g>

  <!-- Arrow -->
  <line x1="170" y1="73" x2="210" y2="73" marker-end="url(#arrow)" style="fill:none;stroke:rgb(156, 154, 146);color:rgb(255, 255, 255);stroke-width:1.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="190" y="65" text-anchor="middle" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:auto">scrape</text>

  <!-- Data Store -->
  <g onclick="sendPrompt('What is a Vertex AI Data Store?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="210" y="45" width="140" height="56" rx="8" stroke-width="0.5" style="fill:rgb(60, 52, 137);stroke:rgb(175, 169, 236);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="280" y="67" text-anchor="middle" dominant-baseline="central" style="fill:rgb(206, 203, 246);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">Data store</text>
    <text x="280" y="85" text-anchor="middle" dominant-baseline="central" style="fill:rgb(175, 169, 236);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Raw chunks stored</text>
  </g>

  <!-- Arrow -->
  <line x1="350" y1="73" x2="390" y2="73" marker-end="url(#arrow)" style="fill:none;stroke:rgb(156, 154, 146);color:rgb(255, 255, 255);stroke-width:1.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="370" y="65" text-anchor="middle" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:auto">embed</text>

  <!-- Vector index -->
  <g onclick="sendPrompt('How does Vertex AI embed and index chunks?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="390" y="45" width="150" height="56" rx="8" stroke-width="0.5" style="fill:rgb(8, 80, 65);stroke:rgb(93, 202, 165);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="465" y="67" text-anchor="middle" dominant-baseline="central" style="fill:rgb(159, 225, 203);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">Vector index</text>
    <text x="465" y="85" text-anchor="middle" dominant-baseline="central" style="fill:rgb(93, 202, 165);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Embeddings in Vertex</text>
  </g>

  <!-- Brace / all-Google label -->
  <rect x="200" y="115" width="350" height="22" rx="4" stroke-width="0" style="fill:var(--color-background-secondary);fill:rgb(38, 38, 36);stroke:none;color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="375" y="130" text-anchor="middle" style="fill:var(--color-text-tertiary);fill:rgb(156, 154, 146);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:auto">all managed by Google Cloud — no code needed</text>

  <!-- Divider -->
  <line x1="40" y1="160" x2="640" y2="160" stroke="var(--color-border-tertiary)" stroke-width="1" stroke-dasharray="4 4" style="fill:rgb(0, 0, 0);stroke:rgba(222, 220, 209, 0.15);color:rgb(255, 255, 255);stroke-width:1px;stroke-dasharray:4px, 4px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>

  <!-- ── QUERY ROW ── -->
  <!-- User -->
  <g onclick="sendPrompt('How does a user question enter the system?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="40" y="320" width="110" height="56" rx="8" stroke-width="0.5" style="fill:rgb(68, 68, 65);stroke:rgb(180, 178, 169);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="95" y="342" text-anchor="middle" dominant-baseline="central" style="fill:rgb(211, 209, 199);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">User</text>
    <text x="95" y="360" text-anchor="middle" dominant-baseline="central" style="fill:rgb(180, 178, 169);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Types a question</text>
  </g>

  <line x1="150" y1="348" x2="188" y2="348" marker-end="url(#arrow)" style="fill:none;stroke:rgb(156, 154, 146);color:rgb(255, 255, 255);stroke-width:1.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>

  <!-- Node.js app -->
  <g onclick="sendPrompt('What does the Node.js app do in this flow?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="188" y="320" width="130" height="56" rx="8" stroke-width="0.5" style="fill:rgb(99, 56, 6);stroke:rgb(239, 159, 39);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="253" y="342" text-anchor="middle" dominant-baseline="central" style="fill:rgb(250, 199, 117);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">Node.js app</text>
    <text x="253" y="360" text-anchor="middle" dominant-baseline="central" style="fill:rgb(239, 159, 39);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">agentService.js</text>
  </g>

  <line x1="318" y1="348" x2="358" y2="348" marker-end="url(#arrow)" style="fill:none;stroke:rgb(156, 154, 146);color:rgb(255, 255, 255);stroke-width:1.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="338" y="340" text-anchor="middle" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:auto">API call</text>

  <!-- Vertex Agent -->
  <g onclick="sendPrompt('What does the Vertex AI agent actually do with the query?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="358" y="320" width="140" height="56" rx="8" stroke-width="0.5" style="fill:rgb(60, 52, 137);stroke:rgb(175, 169, 236);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="428" y="342" text-anchor="middle" dominant-baseline="central" style="fill:rgb(206, 203, 246);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">Vertex AI agent</text>
    <text x="428" y="360" text-anchor="middle" dominant-baseline="central" style="fill:rgb(175, 169, 236);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Searches data store</text>
  </g>

  <line x1="498" y1="348" x2="538" y2="348" marker-end="url(#arrow)" style="fill:none;stroke:rgb(156, 154, 146);color:rgb(255, 255, 255);stroke-width:1.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>

  <!-- LLM answer -->
  <g onclick="sendPrompt('How does the LLM generate the final answer?')" style="fill:rgb(0, 0, 0);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto">
    <rect x="538" y="320" width="102" height="56" rx="8" stroke-width="0.5" style="fill:rgb(8, 80, 65);stroke:rgb(93, 202, 165);color:rgb(255, 255, 255);stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
    <text x="589" y="342" text-anchor="middle" dominant-baseline="central" style="fill:rgb(159, 225, 203);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central">LLM</text>
    <text x="589" y="360" text-anchor="middle" dominant-baseline="central" style="fill:rgb(93, 202, 165);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:central">Generates answer</text>
  </g>

  <!-- Return arrow (curved, goes under) -->
  <path d="M589 376 Q589 430 253 430 Q100 430 95 376" fill="none" stroke="var(--color-border-secondary)" stroke-width="1.2" stroke-dasharray="5 3" marker-end="url(#arrow)" style="fill:none;stroke:rgba(222, 220, 209, 0.3);color:rgb(255, 255, 255);stroke-width:1.2px;stroke-dasharray:5px, 3px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="340" y="448" text-anchor="middle" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:middle;dominant-baseline:auto">answer + citations returned</text>

  <!-- Vertical connector: Vector index ↔ Vertex agent -->
  <line x1="428" y1="101" x2="428" y2="320" stroke="var(--color-border-secondary)" stroke-width="1" stroke-dasharray="4 3" marker-end="url(#arrow)" mask="url(#imagine-text-gaps-ltxpu4)" style="fill:rgb(0, 0, 0);stroke:rgba(222, 220, 209, 0.3);color:rgb(255, 255, 255);stroke-width:1px;stroke-dasharray:4px, 3px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="444" y="215" text-anchor="start" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:start;dominant-baseline:auto">retrieval</text>

  <!-- Legend -->
  <rect x="40" y="470" width="600" height="36" rx="6" stroke-width="0" style="fill:var(--color-background-secondary);fill:rgb(38, 38, 36);stroke:none;color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <rect x="54" y="481" width="12" height="12" rx="2" stroke-width="0" style="fill:rgb(68, 68, 65);stroke:rgb(180, 178, 169);color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="72" y="491" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:start;dominant-baseline:auto">input/output</text>
  <rect x="154" y="481" width="12" height="12" rx="2" stroke-width="0" style="fill:rgb(60, 52, 137);stroke:rgb(175, 169, 236);color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="172" y="491" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:start;dominant-baseline:auto">Google Cloud</text>
  <rect x="272" y="481" width="12" height="12" rx="2" stroke-width="0" style="fill:rgb(8, 80, 65);stroke:rgb(93, 202, 165);color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="290" y="491" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:start;dominant-baseline:auto">vector / LLM</text>
  <rect x="390" y="481" width="12" height="12" rx="2" stroke-width="0" style="fill:rgb(99, 56, 6);stroke:rgb(239, 159, 39);color:rgb(255, 255, 255);stroke-width:0px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:16px;font-weight:400;text-anchor:start;dominant-baseline:auto"/>
  <text x="408" y="491" style="fill:rgb(194, 192, 182);stroke:none;color:rgb(255, 255, 255);stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;opacity:1;font-family:&quot;Anthropic Sans&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif;font-size:12px;font-weight:400;text-anchor:start;dominant-baseline:auto">your code</text>
</svg>ding vertex_rag_pipeline.svg…]()



1. Content is ingested into a Vertex AI Data Store (done once, in the console)
2. A client sends a question via `POST /api/search`
3. Vertex AI embeds the question, retrieves the top matching chunks
4. The LLM generates a grounded answer with citations
5. The server returns a structured JSON response

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Google Cloud](https://cloud.google.com/) account with billing enabled
- The [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) installed locally
- A Vertex AI Data Store already created

---

## Project Structure

```
vertex-ai-rag-server/
├── .env                              ← your secret config (never commit)
├── .env.example                      ← template for other devs
├── .gitignore
├── package.json
├── server.js                         ← starts the server
├── app.js                            ← Express app factory (used by server + tests)
├── src/
│   ├── config/
│   │   └── env.js                    ← centralized env validation
│   ├── services/
│   │   └── searchService.js          ← Vertex AI search logic + agent preamble
│   ├── controllers/
│   │   └── searchController.js       ← request/response handling
│   ├── routes/
│   │   └── searchRoutes.js           ← route definitions
│   └── middleware/
│       └── errorHandler.js           ← global error handler
├── tests/
│   ├── routes/
│   │   ├── health.test.js            ← health + 404 tests
│   │   └── search.test.js            ← search endpoint tests (mocked API)
│   └── middleware/
│       └── errorHandler.test.js      ← error handler tests
└── readme.md
```

---

## Installation

```bash
# Clone the repo
git clone <your-repo-url> && cd vertex-ai-rag-server

# Install dependencies
npm install
```

---

## Configuration

Copy the environment template and fill in your values:

```bash
cp .env.example .env
```

```env
# Google Cloud
PROJECT_ID="your-gcp-project-id"
LOCATION="global"
DATA_STORE_ID="your-data-store-id"

# Server
PORT=3000
NODE_ENV=development

# Agent persona (optional) — personalizes the AI assistant for your business
# Leave empty for a generic assistant
AGENT_PERSONA="Acme Corp, a cloud computing company based in San Francisco"
```

> `LOCATION` is typically `global`, but may be `us` or `eu` depending on where you created your data store.

---

## Usage

### Authenticate with Google Cloud

```bash
gcloud auth application-default login
```

### Start the server

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

You should see:

```
🚀 Vertex AI RAG Server running on http://localhost:3000
   Environment: development
   Health:      http://localhost:3000/api/health
   Search:      POST http://localhost:3000/api/search
```

---

## API Reference

### Health Check

```
GET /api/health
```

**Response:**

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "uptime": 42,
    "environment": "development"
  }
}
```

### Search

```
POST /api/search
Content-Type: application/json
```

**Request body:**

```json
{
  "query": "what services do you offer"
}
```

**Success response (200):**

```json
{
  "success": true,
  "data": {
    "answer": "The company provides comprehensive facilities management...",
    "citations": [
      { "title": "Services Page", "uri": "https://example.com/services" }
    ],
    "resultCount": 5,
    "confidence": {
      "skippedReasons": [],
      "safetyScores": {
        "Toxicity": 0.05
      }
    }
  }
}
```

**Error response (400):**

```json
{
  "success": false,
  "error": "A non-empty \"query\" string is required in the request body."
}
```

**No answer found (404):**

```json
{
  "success": false,
  "error": "No answer found for the given query.",
  "data": {
    "resultCount": 0,
    "confidence": {
      "skippedReasons": ["OUT_OF_DOMAIN_QUERY_IGNORED"],
      "safetyScores": {}
    }
  }
}
```

### Quick Test

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d "{\"query\": \"what services do you offer\"}"
```

---

## Testing

Tests use [Jest](https://jestjs.io/) and [Supertest](https://github.com/ladakh/supertest). The Vertex AI API is fully mocked — no Google Cloud credentials are needed to run tests.

```bash
# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run with coverage report
npm run test:coverage
```

### Test Coverage

| Suite | Tests | What it covers |
|---|---|---|
| `health.test.js` | 3 | Health endpoint returns 200, unknown routes return 404 |
| `search.test.js` | 8 | Input validation (empty body, missing query, blank string, wrong type), successful search with answer/citations/confidence, query trimming, no answer → 404, API failure → 500 |
| `errorHandler.test.js` | 3 | Default 500 status, custom statusCode, hides internal errors in production |

---

## Confidence & Safety

Every search response includes a `confidence` object with two signals:

| Field | Meaning |
|---|---|
| `skippedReasons` | Empty array = answer generated successfully. If populated, explains why the summary was skipped (e.g. `OUT_OF_DOMAIN_QUERY_IGNORED`, `NO_RELEVANT_CONTENT`, `POTENTIAL_POLICY_VIOLATION`) |
| `safetyScores` | Safety category → score map. Lower is better — a high score means the response was flagged for that category |

---

## Troubleshooting

**`Error: Could not load the default credentials`**
Run `gcloud auth application-default login` and try again.

**`Error: 404 Data store not found`**
Double-check `DATA_STORE_ID` and `PROJECT_ID` in `.env`. Make sure the data store finished indexing.

**Answer is empty or unhelpful**
The data store may not have indexed enough content, or the question doesn't match the source material. Check the `confidence.skippedReasons` field in the response for details.

---

## Dependencies

| Package | Purpose |
|---|---|
| `express` | HTTP server framework |
| `@google-cloud/discoveryengine` | Vertex AI Search SDK |
| `cors` | Cross-origin request support |
| `helmet` | Security headers |
| `morgan` | Request logging |
| `dotenv` | Loads `.env` config into `process.env` |

### Dev Dependencies

| Package | Purpose |
|---|---|
| `jest` | Test runner and assertion library |
| `supertest` | HTTP assertion library for Express apps |

---

## License

MIT
