import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createDemo} from './helpers/demo-harness.mjs';
import {designOptions} from '../src/design.mjs';

execFileSync(process.execPath,['scripts/build.mjs'],{cwd:new URL('..',import.meta.url)});

test('comparison gallery opens each complete design and preserves real course links',async()=>{
 const d=createDemo({hash:'#/designs'});
 assert.equal(d.document.querySelectorAll('.design-option').length,6);
 assert.ok(d.has('[data-open-home][data-design="classic"]'),'original teal version must be selectable');
 assert.match(d.text(),/Explore the possibilities/);
 assert.equal(d.find('.design-gallery').getAttribute('lang'),'en');
 assert.doesNotMatch(d.text(),/[\u3400-\u9fff]/,'the review entry must be entirely English');
 for(const option of designOptions) assert.match(d.find(`.option-${option.id}`).textContent,new RegExp(option.name));
 for(const option of designOptions){
  await d.go('#/designs');await d.click(`[data-open-home][data-design="${option.id}"]`);
  assert.equal(d.hash(),'#/');assert.ok(d.has(`.hero-${option.id}`));
  assert.equal(d.document.documentElement.getAttribute('data-design'),option.id);
  assert.doesNotMatch(d.find('.design-toolbar').textContent,/[\u3400-\u9fff]/);
  assert.match(d.find('.reading-toggle').textContent,new RegExp(['classic','classic-dark'].includes(option.id)?'Original text size':'Larger text'));
  await d.click('.hero .actions a[href="#/courses"]');assert.equal(d.document.querySelectorAll('.course-card').length,4);
 }
});
test('design and reading preferences survive route changes without changing learner state',async()=>{
 const d=createDemo({session:'alex',hash:'#/courses'});const original=d.state();
 await d.input('#course-search','liver');await d.click('[data-design="editorial"]');
 assert.equal(d.find('#course-search').value,'liver');assert.equal(d.document.querySelectorAll('.course-card').length,1);
 await d.click('[data-action="reading-toggle"]');
 assert.equal(d.document.documentElement.getAttribute('data-reading'),'large');
 assert.match(d.find('.reading-toggle').textContent,/Standard text/);
 assert.equal(d.find('[data-action="reading-toggle"]').getAttribute('aria-pressed'),'true');
 await d.go('#/library');assert.equal(d.document.documentElement.getAttribute('data-design'),'editorial');
 assert.equal(d.document.documentElement.getAttribute('data-reading'),'large');assert.deepEqual(d.state(),original);
 await d.click('[data-action="reading-toggle"]');assert.equal(d.document.documentElement.getAttribute('data-reading'),'comfortable');
});
test('all six designs retain free-learner previews, locked lessons and return navigation',async()=>{
 for(const option of designOptions){
  const d=createDemo({session:'alex'});await d.click(`[data-design="${option.id}"]`);
  await d.go('#/library');assert.ok(d.has('#locked-collection [data-action="buy-course"]'));
  await d.go('#/learn/head-neck/connections');assert.match(d.find('#main').textContent,/Full lesson locked/);
  await d.click('.video-overlay a[href="#/learn/head-neck/overview"]');assert.match(d.find('#main').textContent,/A space for the real lesson/);
  await d.go('#/membership');await d.click('.breadcrumb a[href="#/library"]');assert.equal(d.hash(),'#/library');
 }
});
test('design switching retains subscriber, purchaser and admin permissions',async()=>{
 for(const option of designOptions){
  for(const [session,course,expected] of [['jordan','head-neck/connections','A space for the real lesson'],['jordan','visceral-gerd/relationships','A space for the real lesson'],['sam','visceral-gerd/relationships','A space for the real lesson']]){
   const d=createDemo({session,hash:'#/learn/'+course});await d.click(`[data-design="${option.id}"]`);assert.match(d.find('#main').textContent,new RegExp(expected));
  }
  const d=createDemo({session:'admin',hash:'#/admin/courses'});await d.click(`[data-design="${option.id}"]`);
  assert.ok(d.has('[data-action="admin-new-course"]'));assert.equal(d.state().session,'admin');
 }
});
test('design and reading controls work with denied browser storage',async()=>{
 const d=createDemo({blockedStorage:true});await d.click('[data-design="studio"]');await d.click('[data-action="reading-toggle"]');
 assert.ok(d.has('.hero-studio'));assert.equal(d.document.documentElement.getAttribute('data-reading'),'large');
 await d.go('#/designs');assert.equal(d.document.querySelectorAll('.design-option').length,6);
});
test('design exports are self-contained, with gallery entry and intact portraits',()=>{
 const html=readFileSync(new URL('../Rouso_Design_Options.html',import.meta.url),'utf8');
 assert.ok(html.includes('if(!location.hash)location.hash="#/designs"'));
 assert.ok(!/<script[^>]+src=|<link[^>]+rel="stylesheet"|@import\s/.test(html));
 assert.ok(!html.includes('./src/assets/rouso-katsaros.jpg'));
 assert.ok(html.includes('data:image/jpeg;base64,'));
});
test('A-D design CSS uses high-contrast text on white and soft reading surfaces',()=>{
 const css=readFileSync(new URL('../src/design.css',import.meta.url),'utf8');
 const luminance=hex=>hex.match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const contrast=(a,b)=>{const values=[luminance(a),luminance(b)].sort((x,y)=>y-x);return(values[0]+.05)/(values[1]+.05);};
 const palettes=[...css.matchAll(/:root(?:\[data-design="[a-z]+"\])?\{([^}]+)\}/g)].map(m=>Object.fromEntries([...m[1].matchAll(/--(ink|muted|teal|paper|soft):(#\w{6})/g)].map(v=>[v[1],v[2]]))).filter(p=>p.ink);
 assert.equal(palettes.length,4);
 for(const palette of palettes){
  for(const background of ['#ffffff',palette.paper,palette.soft]){
   assert.ok(contrast(palette.ink,background)>=7,'primary text must meet 7:1');
   assert.ok(contrast(palette.muted,background)>=4.5,'secondary text must meet 4.5:1');
  }
  assert.ok(contrast('#ffffff',palette.teal)>=4.5,'primary button text must meet 4.5:1');
 }
 assert.match(css,/:root\{font-size:112\.5%/);assert.match(css,/data-reading="large"\]\{font-size:125%/);
});

test('original light choice keeps the original typography and separate theme switching',async()=>{
 const d=createDemo();await d.click('[data-design="classic"]');
 assert.equal(d.find('#design-theme').getAttribute('media'),'not all');
 assert.ok(d.has('.hero-classic h1 em'));assert.equal(d.find('.reading-toggle').disabled,true);
 const css=d.document.querySelector('style').textContent;
 assert.match(css,/--muted:#5d7075;--teal:#217667/);assert.match(css,/font-size:16px/);
 await d.click('[data-design="academy"]');assert.equal(d.find('#design-theme').getAttribute('media'),'all');
});

for(const [file,design] of [['A_Academy','academy'],['B_Studio','studio'],['C_Journal','editorial'],['D_Momentum','momentum'],['E_Original_Light','classic'],['F_Original_Dark','classic-dark']]){
 test(`individual ${file} export opens its named design even after another saved choice`,async()=>{
  const exportFile=`Rouso_Demo_${file}.html`;
  const html=readFileSync(new URL('../'+exportFile,import.meta.url),'utf8');
  assert.ok(!/<script[^>]+src=|<link[^>]+rel="stylesheet"|@import\s/.test(html));
  assert.ok(!html.includes('./src/assets/rouso-katsaros.jpg'));
  const d=createDemo({exportFile,designPreference:design==='studio'?'academy':'studio',session:'alex'});
  assert.equal(d.document.documentElement.getAttribute('data-design'),design);
  assert.ok(d.has(`.hero-${design}`));
  await d.click('.hero .actions a[href="#/courses"]');assert.equal(d.document.querySelectorAll('.course-card').length,4);
  await d.go('#/learn/head-neck/connections');assert.match(d.find('#main').textContent,/Full lesson locked/);
 });
}
test('original dark skin has explicit dark surfaces, readable text and a white navigation bar',()=>{
 const css=readFileSync(new URL('../src/original-dark.css',import.meta.url),'utf8');
 const palette=css.match(/:root\[data-design="classic-dark"\]\{([^}]+)\}/)[1];
 const surface=palette.match(/background:(#\w{6})/)[1];assert.equal(surface,'#181a19');
 const luminance=hex=>hex.match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 for(const token of ['ink','muted']){
  const color=palette.match(new RegExp('--'+token+':(#\\w{6})'))[1];
  assert.ok((luminance(color)+.05)/(luminance(surface)+.05)>=7);
 }
 assert.match(css,/\[data-design="classic-dark"\] \.header\{[^}]*background:#fff/);
});
