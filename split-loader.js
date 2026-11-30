(function(){var M={"index.pck": {"parts": 7, "gzip": false, "type": "application/octet-stream", "prefix": "pck"}, "index.wasm": {"parts": 1, "gzip": true, "type": "application/wasm", "prefix": "wasm"}};var of=window.fetch.bind(window);
function dec(t){var s=atob(t),n=s.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=s.charCodeAt(i);return u;}
async function build(k){var m=M[k],arr=[];for(var i=0;i<m.parts;i++){var r=await of(m.prefix+'.b64.'+String(i).padStart(2,'0')+'.txt',{cache:'no-cache'});if(!r.ok)throw new Error('part '+i+' '+r.status);arr.push(dec((await r.text()).trim()));}
var blob=new Blob(arr);if(m.gzip){var ds=blob.stream().pipeThrough(new DecompressionStream('gzip'));blob=await new Response(ds).blob();}
return new Response(blob,{status:200,headers:{'Content-Type':m.type,'Content-Length':String(blob.size)}});}
window.fetch=function(u,o){var s=(typeof u==='string')?u:(u&&u.url)||'';var b=s.split('?')[0].split('/').pop();if(M[b])return build(b);return of(u,o);};})();