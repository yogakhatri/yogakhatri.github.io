import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(dirname(fileURLToPath(import.meta.url))),'dist');
const port=Number(process.env.PORT || 4173);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8','.ps1':'text/plain; charset=utf-8','.sh':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost');
  const file=resolve(root,'.'+decodeURIComponent(url.pathname));
  if(file!==root && !file.startsWith(root+sep)) {res.writeHead(403);return res.end('Forbidden');}
  const info=await stat(file);
  if(info.isDirectory() && !url.pathname.endsWith('/')) {res.writeHead(301,{Location:url.pathname+'/'+url.search});return res.end();}
  const target=info.isDirectory()?resolve(file,'index.html'):file;
  const body=await readFile(target);
  res.writeHead(200,{'Content-Type':mime[extname(target)] || 'text/plain; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
  res.end(req.method==='HEAD'?undefined:body);
 } catch {
  res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
  res.end(await readFile(resolve(root,'404.html')).catch(()=>Buffer.from('Build the site first with npm run build.')));
 }
});
server.on('error',error=>{console.error(`Preview could not start: ${error.code}. Choose another PORT if necessary.`);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://localhost:${port}`));
