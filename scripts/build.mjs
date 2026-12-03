import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
await mkdir('dist', { recursive: true });
await cp('src', 'dist/src', { recursive: true });
// Tiny dependency-free bundler for this local ES-module graph. Produces a
// self-contained HTML demo that can be opened without a local web server.
const modules=new Map();
async function bundle(file){
 const full=resolve(file);if(modules.has(full))return modules.get(full).id;
 const entry={id:modules.size,code:''};modules.set(full,entry);
 let source=await readFile(full,'utf8');
 const imports=[...source.matchAll(/^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?\s*$/gm)];
 for(const match of imports){const dep=await bundle(resolve(dirname(full),match[2]));source=source.replace(match[0],`const {${match[1]}} = __modules[${dep}];`);}
 const exports=[...source.matchAll(/\bexport\s+(?:function|const|let)\s+(\w+)/g)].map(m=>m[1]);
 source=source.replace(/\bexport\s+(?=function|const|let)/g,'');
 entry.code=`__modules[${entry.id}] = (() => {\n${source}\nreturn {${exports.join(',')}};\n})();`;
 return entry.id;
}
await bundle('src/app.mjs');
const order=[];const seen=new Set();
function visit(id){if(seen.has(id))return;seen.add(id);const entry=[...modules.values()].find(m=>m.id===id);for(const m of entry.code.matchAll(/= __modules\[(\d+)\]/g))visit(Number(m[1]));order.push(entry.code);}
visit(0);
const portrait=await readFile('src/assets/rouso-katsaros.jpg');
const code=`const __modules = {};\n${order.join('\n')}`.replaceAll('./src/assets/rouso-katsaros.jpg',`data:image/jpeg;base64,${portrait.toString('base64')}`);
const css=(await readFile('src/styles.css','utf8')).replace(/^@import[^\r\n]*(?:\r?\n|$)/gm,'');
const adminCss=await readFile('src/admin.css','utf8');
const designCss=await readFile('src/design.css','utf8');
const reviewCss=await readFile('src/review.css','utf8');
const originalDarkCss=await readFile('src/original-dark.css','utf8');
const html=(await readFile('index.html','utf8')).replace('<link rel="stylesheet" href="./src/styles.css">',()=>`<style>${css}</style>`).replace('<link rel="stylesheet" href="./src/admin.css">',()=>`<style>${adminCss}</style>`).replace('<link id="design-theme" rel="stylesheet" href="./src/design.css">',()=>`<style id="design-theme">${designCss}</style>`).replace('<link rel="stylesheet" href="./src/review.css">',()=>`<style>${reviewCss}</style>`).replace('<link rel="stylesheet" href="./src/original-dark.css">',()=>`<style>${originalDarkCss}</style>`).replace('<script type="module" src="./src/app.mjs"></script>',()=>`<script type="module">${code.replace(/<\/script/gi,'<\\/script')}</script>`);
await writeFile('dist/index.html',html,'utf8');
await writeFile('Rouso_Demo.html',html,'utf8');
await writeFile('Rouso_Design_Options.html',html.replace('<script type="module">','<script type="module">if(!location.hash)location.hash="#/designs";\n'),'utf8');
console.log(`Built self-contained demo in dist/index.html (${modules.size} modules).`);

const individualDesigns=[['A_Academy','academy'],['B_Studio','studio'],['C_Journal','editorial'],['D_Momentum','momentum'],['E_Original_Light','classic'],['F_Original_Dark','classic-dark']];
for(const [name,design] of individualDesigns){
 const variant=html.replace('<html lang="en">',`<html lang="en" data-initial-design="${design}">`);
 await writeFile(`Rouso_Demo_${name}.html`,variant,'utf8');
}
console.log('Built six separate, self-contained design demos.');
