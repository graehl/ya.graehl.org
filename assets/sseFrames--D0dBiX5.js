function o(r){const n=r.indexOf(`

`),e=r.indexOf(`\r
\r
`);return n===-1&&e===-1?{index:-1,length:0}:n!==-1&&(e===-1||n<e)?{index:n,length:2}:{index:e,length:4}}function d(r){let n="message";const e=[];for(const t of r.replace(/\r\n/g,`
`).split(`
`))!t||t.startsWith(":")||(t.startsWith("event:")?n=t.slice(6).trim():t.startsWith("data:")&&e.push(t.slice(5).trimStart()));return{event:n,data:e.length?e.join(`
`):null}}async function u(r,n,e){const t=new TextDecoder;let i="";for(;;){const l=await r.read();if(l.done||e.aborted)return null;i+=t.decode(l.value,{stream:!0});let s=o(i);for(;s.index!==-1;){const c=d(i.slice(0,s.index));i=i.slice(s.index+s.length);const a=n(c);if(a!=null)return a;s=o(i)}}}export{u as r};
//# sourceMappingURL=sseFrames--D0dBiX5.js.map
