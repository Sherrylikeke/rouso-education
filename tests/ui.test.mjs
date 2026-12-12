import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createDemo,actionCoverage} from './helpers/demo-harness.mjs';

execFileSync(process.execPath,['scripts/build.mjs'],{cwd:new URL('..',import.meta.url)});
test('free learner can return directly from membership management',async()=>{
 const d=createDemo({session:'alex',hash:'#/library'});
 await d.click('.section-title a[href="#/membership"]');assert.equal(d.hash(),'#/membership');
 assert.ok(d.has('.breadcrumb a[href="#/library"]'),'membership needs a visible return to My learning');
 await d.click('.breadcrumb a[href="#/library"]');assert.equal(d.hash(),'#/library');assert.match(d.text(),/Welcome back, Alex/);
});
test('free learner sees locked recommendations and can preview or purchase them',async()=>{
 const d=createDemo({session:'alex',hash:'#/library'});
 assert.ok(d.has('#locked-collection'),'My learning must expose discoverable locked courses');
 assert.match(d.find('#locked-collection').textContent,/The head & neck/);
 assert.match(d.find('#locked-collection').textContent,/Visceral connections/);
 assert.ok(d.has('#locked-collection [data-action="buy-course"]'));
});
test('canceling login discards its deferred action before a new signup',async()=>{
 const d=createDemo({hash:'#/course/head-neck'});await d.click('[data-action="save-course"]');
 await d.click('[data-action="close-modal"]');await d.click('.nav-actions [data-action="signup"]');
 await d.input('#signup-form input','Taylor');await d.submit('#signup-form');
 const state=d.state();assert.equal(state.members.at(-1).name,'Taylor');assert.equal(state.saved[state.session]?.length||0,0,'canceled save must not resume after unrelated signup');
});
test('switching course and free-resource pages does not carry incompatible filters',async()=>{
 const d=createDemo({hash:'#/courses'});await d.click('[data-category="Head & neck"]');
 assert.equal(d.document.querySelectorAll('.course-card').length,1);
 await d.click('a[href="#/resources"]');assert.equal(d.document.querySelectorAll('.course-card').length,2);
});
test('a locked chapter always has a visible direct route to its free preview',async()=>{
 const d=createDemo({session:'alex',hash:'#/learn/head-neck/connections'});
 assert.ok(d.has('.video-overlay a[href="#/learn/head-neck/overview"]'));
 const css=d.document.querySelector('style').textContent;
 assert.ok(!css.includes('.video-overlay .stack>a:first-child{display:none}'),'preview link must not be hidden by layout');
});

test('header, footer, course and learning links lead to real pages for all sample roles',async()=>{
 for(const session of [null,'alex','jordan','sam','admin']){
  const d=createDemo({session});
  for(const path of ['#/','#/courses','#/resources','#/instructor','#/library','#/membership','#/course/head-neck','#/learn/head-neck/overview','#/admin/overview']){
   await d.go(path);
   const targets=[...new Set([...d.document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>h.startsWith('#/')))];
   for(const href of targets){await d.go(path);const a=[...d.document.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===href);await d.click(a);assert.equal(d.hash(),href);assert.ok(!d.find('#main').textContent.includes('Page not found.'),`${session} ${path} -> ${href}`);}
  }
 }
});
test('instructor introduction connects discovery, course trust, free previews and membership',async()=>{
 const d=createDemo({session:'alex'});
 await d.click('.instructor-intro a[href="#/instructor"]');assert.equal(d.hash(),'#/instructor');assert.match(d.document.title,/Meet Rouso/);
 assert.match(d.find('#main').textContent,/Rouso Katsaros/);assert.ok(d.has('.instructor-portrait img[alt*="Rouso Katsaros"]'));
 const sources=[...d.document.querySelectorAll('.profile-sources a')];assert.equal(sources.length,3);
 for(const a of sources){assert.match(a.getAttribute('href'),/^https:\/\//);assert.equal(a.getAttribute('target'),'_blank');assert.match(a.getAttribute('rel'),/noopener/);}
 await d.click('.instructor-hero a[href="#/courses"]');await d.click('.course-art[href="#/course/head-neck"]');
 await d.click('.instructor-card a');assert.equal(d.hash(),'#/instructor');
 await d.click('.instructor-learning a[href="#/course/neurovascular"]');await d.click('.panel a[href="#/learn/neurovascular/overview"]');assert.ok(d.has('[data-action="complete-lesson"]'));
 await d.go('#/instructor');await d.click('.instructor-learning a[href="#/membership"]');await d.click('.breadcrumb a');assert.equal(d.hash(),'#/library');
 await d.go('#/instructor');await d.click('.breadcrumb a');assert.equal(d.hash(),'#/courses');
});
test('catalog search, topic/access filtering and empty-state reset work',async()=>{
 const d=createDemo({hash:'#/courses'});await d.input('#course-search','liver');assert.equal(d.document.querySelectorAll('.course-card').length,1);
 await d.input('#course-search','nonexistent');assert.ok(d.has('[data-action="clear-filters"]'));
 await d.click('[data-action="clear-filters"]');assert.equal(d.document.querySelectorAll('.course-card').length,4);
 await d.select('#access-filter','purchase');assert.equal(d.document.querySelectorAll('.course-card').length,1);
 await d.select('#access-filter','all');await d.click('[data-category="Neurovascular"]');assert.equal(d.document.querySelectorAll('.course-card').length,1);
});
test('mobile navigation, about modal and backdrop/Escape close are interactive',async()=>{
 const d=createDemo();await d.click('[data-action="menu"]');assert.equal(d.find('[data-action="menu"]').getAttribute('aria-expanded'),'true');
 await d.click('[data-action="menu"]');assert.equal(d.find('[data-action="menu"]').getAttribute('aria-expanded'),'false');
 await d.click('[data-action="about"]');assert.ok(d.find('#app').inert);await d.key('[data-action="close-modal"]','Escape');assert.ok(!d.has('[role="dialog"]'));assert.equal(d.find('#app').inert,false);
 await d.click('[data-action="about"]');await d.click('.dialog-backdrop');assert.ok(!d.has('[role="dialog"]'));
});
test('guest login and logout return to stable navigation',async()=>{
 const d=createDemo();await d.click('[data-action="login"]');await d.click('[data-action="select-account"][data-id="alex"]');assert.equal(d.hash(),'#/library');assert.equal(d.state().session,'alex');
 await d.click('[data-action="logout"]');assert.equal(d.hash(),'#/');assert.equal(d.state().session,null);
});
test('guest purchase resumes after selecting a sample account',async()=>{
 const d=createDemo({hash:'#/course/visceral-gerd'});await d.click('[data-action="buy-course"]');await d.click('[data-action="select-account"][data-id="alex"]');
 assert.ok(d.has('[data-action="confirm-checkout"]'),'checkout must remain open after login');
 await d.click('[data-action="confirm-checkout"]');assert.deepEqual(d.state().members.find(m=>m.id==='alex').purchases,['visceral-gerd']);assert.equal(d.hash(),'#/course/visceral-gerd');
});
test('guest signup resumes a requested subscription without creating a real credential',async()=>{
 const d=createDemo({hash:'#/membership'});await d.click('[data-action="subscribe"]');await d.click('#dialog-root [data-action="signup"]');
 await d.input('#signup-form input','Casey');await d.submit('#signup-form');assert.ok(d.has('[data-action="confirm-checkout"]'));
 await d.click('[data-action="confirm-checkout"]');const state=d.state(),m=state.members.find(m=>m.id===state.session);assert.equal(m.subscription.plan,'monthly');assert.equal(d.hash(),'#/library');assert.ok(!Object.hasOwn(m,'password'));
});
test('annual subscription, cancellation, resume, expiry and renewal work independently of purchases',async()=>{
 const d=createDemo({session:'sam',hash:'#/membership'});await d.click('[data-action="billing"][data-kind="annual"]');assert.equal(d.find('[data-action="subscribe"]').dataset.kind,'annual');
 await d.click('[data-action="subscribe"]');await d.click('[data-action="confirm-checkout"]');await d.go('#/membership');assert.equal(d.state().members[2].subscription.plan,'annual');
 await d.click('[data-action="cancel-subscription"]');assert.equal(d.state().members[2].subscription.status,'canceling');
 await d.click('[data-action="resume-subscription"]');assert.equal(d.state().members[2].subscription.status,'active');
 await d.click('[data-action="expire-subscription"]');assert.equal(d.state().members[2].subscription.status,'expired');assert.deepEqual(d.state().members[2].purchases,['visceral-gerd']);
 await d.click('[data-action="subscribe"]');await d.click('[data-action="confirm-checkout"]');assert.equal(d.state().members[2].subscription.status,'active');
});
test('save/unsave, complete/uncomplete and learning-resource tabs work',async()=>{
 const d=createDemo({session:'alex',hash:'#/course/head-neck'});await d.click('[data-action="save-course"]');assert.deepEqual(d.state().saved.alex,['head-neck']);await d.click('[data-action="save-course"]');assert.deepEqual(d.state().saved.alex,[]);
 await d.go('#/learn/neurovascular/overview');await d.click('[data-action="complete-lesson"]');assert.deepEqual(d.state().progress.alex.neurovascular,['overview']);
 await d.click('[data-action="complete-lesson"]');assert.deepEqual(d.state().progress.alex.neurovascular,[]);
 await d.click('#tab-resources');assert.equal(d.find('#tab-resources').getAttribute('aria-selected'),'true');await d.click('[data-action="view-resource"]');assert.match(d.find('[role="dialog"]').textContent,/Companion notes preview/);await d.click('[data-action="close-modal"]');
 await d.click('#tab-overview');await d.key('#tab-overview','ArrowRight');assert.equal(d.find('#tab-resources').getAttribute('aria-selected'),'true');await d.key('#tab-resources','Home');assert.equal(d.find('#tab-overview').getAttribute('aria-selected'),'true');
});
test('previewing a paid course does not unlock the full companion resource',async()=>{
 const d=createDemo({session:'alex',hash:'#/learn/head-neck/overview'});await d.click('#tab-resources');await d.click('[data-action="view-resource"]');assert.match(d.find('[role="dialog"]').textContent,/Companion resource access/);assert.ok(!d.has('.sample-document'));
});
test('guest completion can sign in and save the originally requested lesson',async()=>{
 const d=createDemo({hash:'#/learn/neurovascular/overview'});await d.click('[data-action="complete-lesson"]');await d.click('[data-action="select-account"][data-id="alex"]');assert.deepEqual(d.state().progress.alex.neurovascular,['overview']);
});
test('Demo controls switch all roles and reset only demo state',async()=>{
 const d=createDemo({session:'alex'});
 for(const id of ['admin','jordan','sam','']){await d.click('[data-action="demo-controls"]');await d.select('#demo-person',id);await d.click('[data-action="apply-person"]');assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,id==='admin'?null:id||'guest');}
 await d.click('[data-action="demo-controls"]');await d.click('[data-action="reset-confirm"]');await d.click('[data-action="reset-demo"]');assert.equal(d.state().session,null);assert.equal(d.state().courses.length,4);assert.equal(d.hash(),'#/');
});
test('FAQ disclosures and free-plan return link respond',async()=>{
 const d=createDemo({session:'alex',hash:'#/membership'});for(const summary of [...d.document.querySelectorAll('summary')]){await d.click(summary);assert.ok(summary.parentElement.hasAttribute('open'));}
 await d.click('[data-action="go-library"]');assert.equal(d.hash(),'#/library');
});

async function fillCourse(d,title='QA course'){
 await d.input('#admin-course-form [name="title"]',title);
 await d.input('#admin-course-form [name="description"]','A fictional course for testing.');
 await d.input('#admin-course-form [name="outcomes"]','Understand the demo workflow.');
}
test('Admin course create, validation, chapter edits, file selection and publish/unpublish work',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/courses'});await d.click('[data-action="admin-new-course"]');
 await d.submit('#admin-course-form');assert.ok(d.has('#admin-course-error'));assert.equal(d.state().courses.length,4);
 await fillCourse(d);await d.click('[data-action="admin-add-lesson"]');assert.equal(d.document.querySelectorAll('.admin-lesson-field').length,2);
 await d.click('.admin-lesson-field:last-child [data-action="admin-remove-lesson"]');
 d.find('[name="assets"]').files=[{name:'qa-notes.pdf',size:42,type:'application/pdf'}];
 await d.submit('#admin-course-form');assert.ok(!d.has('[role="dialog"]'),d.document.querySelector('#admin-course-error')?.textContent);
 let c=d.state().courses.at(-1);assert.equal(c.title,'QA course');assert.equal(c.status,'draft');assert.equal(c.assets[0].size,42);assert.ok(!Object.hasOwn(c.assets[0],'content'));
 await d.click(`[data-action="admin-edit-course"][data-id="${c.id}"]`);await d.input('[name="title"]','QA course revised');await d.submit('#admin-course-form');
 await d.click(`[data-action="admin-toggle-publish"][data-id="${c.id}"]`);await d.click('[data-action="admin-confirm-publish"]');assert.equal(d.state().courses.at(-1).status,'published');
 await d.click(`[data-action="admin-toggle-publish"][data-id="${c.id}"]`);await d.click('[data-action="admin-confirm-publish"]');assert.equal(d.state().courses.at(-1).status,'draft');
 assert.ok(d.state().audit.length>=4);
});
test('Admin rejects invalid file metadata without persisting a course',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/courses'});await d.click('[data-action="admin-new-course"]');await fillCourse(d);
 d.find('[name="assets"]').files=[{name:'malware.exe',size:42,type:'application/octet-stream'}];await d.submit('#admin-course-form');assert.match(d.find('#admin-course-error').textContent,/Select PDF/);assert.equal(d.state().courses.length,4);
 await d.click('[data-action="close-modal"]');
});
test('Admin grants/revokes scoped access and preserves individual purchases',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/members'});await d.click('[data-action="admin-member"][data-id="sam"]');
 await d.select('#admin-grant-form [name="courseId"]','visceral-gerd');await d.input('[name="reason"]','Workshop follow-up');await d.input('[name="expiresAt"]','2099-12-31T12:00');await d.submit('#admin-grant-form');
 assert.ok(!d.has('[role="dialog"]'),d.document.querySelector('#admin-grant-error')?.textContent);assert.equal(d.state().members[2].grants.length,1);
 await d.click('[data-action="admin-member"][data-id="sam"]');await d.click('[data-action="admin-revoke-grant"]');assert.equal(d.state().members[2].grants[0].revoked,true);assert.deepEqual(d.state().members[2].purchases,['visceral-gerd']);
 await d.click('[data-action="admin-preview-member"]');assert.equal(d.hash(),'#/library');assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,'sam');
});
test('Admin subscription expiry and member/course search update the displayed records',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/members'});await d.input('#admin-member-search','Jordan');assert.equal(d.document.querySelectorAll('tbody tr').length,1);
 await d.click('[data-action="admin-member"][data-id="jordan"]');await d.click('[data-action="admin-expire-member"]');assert.equal(d.state().members[1].subscription.status,'expired');await d.click('[data-action="close-modal"]');
 await d.go('#/admin/courses');await d.input('#admin-course-search','liver');assert.equal(d.document.querySelectorAll('tbody tr').length,1);
});
test('resource access dialog closes when its preview link points to the current chapter',async()=>{
 const d=createDemo({session:'alex',hash:'#/learn/head-neck/overview'});await d.click('#tab-resources');await d.click('[data-action="view-resource"]');
 await d.click('#dialog-root a[href="#/learn/head-neck/overview"]');assert.ok(!d.has('[role="dialog"]'));assert.equal(d.find('#app').inert,false);
});
test('modal focus wraps with Tab and Shift+Tab and returns to its opener',async()=>{
 const d=createDemo();const opener=d.find('[data-action="about"]');opener.focus();await d.click(opener);
 const close=d.find('[data-action="close-modal"]');close.focus();const event=await d.key('[data-action="close-modal"]','Tab');assert.ok(event.defaultPrevented);assert.equal(d.document.activeElement,close);
 await d.key('[data-action="close-modal"]','Tab',true);assert.equal(d.document.activeElement,close);
 await d.click(close);assert.equal(d.document.activeElement,opener);
});
test('invalid routes and unavailable storage do not crash the UI',async()=>{
 const d=createDemo({blockedStorage:true});await d.go('#/course/missing');assert.match(d.find('#main').textContent,/Page not found/);
 await d.go('#/');await d.click('[data-action="signup"]');await d.input('#signup-form input','Offline Casey');await d.submit('#signup-form');assert.match(d.find('#main').textContent,/Welcome back, Offline/);
});
test('all declared learner/admin action types have been exercised by clicks',()=>{
 const files=['learner.mjs','admin.mjs'].map(file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8'));
 const actions=files.flatMap(text=>[...text.matchAll(/case '([^']+)':/g)].map(m=>m[1]));
 assert.deepEqual([...new Set(actions)].filter(a=>!actionCoverage.has(a)),[]);
});
