import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {initialState} from '../src/store.mjs';

execFileSync(process.execPath,['scripts/build.mjs'],{cwd:new URL('..',import.meta.url)});
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const code=html.match(/<script type="module">([\s\S]*)<\/script>/)[1];
// These exercise the exported module graph and rendered markup. They are not
// browser/DOM, layout, accessibility or end-to-end interaction tests.
function renderRoute(hash,session=null){
 const state=initialState();state.session=session;
 const app={innerHTML:''};
 const sandbox={structuredClone,crypto:webcrypto,Date,Intl,console,setTimeout,clearTimeout,location:{hash},document:{querySelector:s=>s==='#app'?app:null,addEventListener(){}},window:{localStorage:{getItem:()=>JSON.stringify(state)},addEventListener(){}}};
 new vm.Script(code).runInNewContext(sandbox,{timeout:1000});
 return app.innerHTML;
}
test('single-file export contains no unresolved module or stylesheet loads',()=>{
 assert.ok(!/<script[^>]+src=/.test(html));assert.ok(!/<link[^>]+rel="stylesheet"/.test(html));
 assert.ok(!/@import\s/.test(html));assert.ok(html.includes(':root{'));new vm.Script(code);
});
test('instructor portrait is embedded intact for the offline presentation',()=>{
 const portrait=readFileSync(new URL('../src/assets/rouso-katsaros.jpg',import.meta.url));
 assert.ok(code.includes(`data:image/jpeg;base64,${portrait.toString('base64')}`));
 assert.ok(!code.includes('./src/assets/rouso-katsaros.jpg'),'offline export must not request a relative image');
});
for(const [path,text] of [['#/','A deeper understanding.'],['#/courses','Find your next connection.'],['#/resources','A good place to begin.'],['#/course/head-neck','What you will explore'],['#/learn/head-neck/overview','A space for the real lesson.'],['#/learn/head-neck/connections','Full lesson locked'],['#/membership','One course. Or a new rhythm.'],['#/library','A space for your learning.']]){
 test(`export initializes route ${path}`,()=>assert.ok(renderRoute(path).includes(text)));
}
test('export renders membership access to all paid courses and independent single-course purchases',()=>{
 assert.ok(renderRoute('#/learn/head-neck/connections','jordan').includes('A space for the real lesson.'));
 assert.ok(renderRoute('#/learn/visceral-gerd/relationships','jordan').includes('A space for the real lesson.'));
 assert.ok(renderRoute('#/learn/visceral-gerd/relationships','sam').includes('A space for the real lesson.'));
});
test('learner library initializes against shared seeded membership state',()=>{
 const markup=renderRoute('#/library','alex');assert.ok(markup.includes('Welcome back, Alex.'));assert.ok(markup.includes('Understanding the liver.'));
});
test('creator workspace gates learners and initializes all admin sections',()=>{
 assert.ok(renderRoute('#/admin/overview','alex').includes('Switch to Rouso in Demo controls'));
 for(const [section,text] of [['overview','A home for your knowledge.'],['courses','Courses & content.'],['members','Members & access.'],['activity','Activity log.']])assert.ok(renderRoute('#/admin/'+section,'admin').includes(text));
});
