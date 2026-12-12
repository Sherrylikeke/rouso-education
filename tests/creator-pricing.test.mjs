import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createDemo} from './helpers/demo-harness.mjs';
import {designOptions} from '../src/design.mjs';
import {parsePrice,formatPrice,coursePrice} from '../src/pricing.mjs';
import {initialState,simulateCheckout,currentUser,learningUser} from '../src/store.mjs';

execFileSync(process.execPath,['scripts/build.mjs'],{cwd:new URL('..',import.meta.url)});
const amount=minor=>new RegExp((minor/100).toFixed(2).replace('.','\\.'));

test('creator can return after every main-menu destination and My learning in all six designs',async()=>{
 for(const design of designOptions){
  const d=createDemo({session:'admin',hash:'#/admin/overview'});
  await d.click(`[data-design="${design.id}"]`);
  for(const href of ['#/','#/courses','#/resources','#/membership','#/instructor']){
   await d.click(`.nav-links a[href="${href}"]`);
   assert.equal(d.state().session,'admin');
   assert.ok(d.has('.creator-preview-bar [data-action="creator-return"]'));
   await d.click('.creator-preview-bar [data-action="creator-return"]');
   assert.ok(d.has('[data-action="admin-new-course"]'));assert.equal(d.hash(),'#/admin/overview');
  }
  await d.click('.nav-actions [data-action="creator-preview"]');
  assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,'alex');
  assert.match(d.find('#main').textContent,/Welcome back, Alex/);
  await d.click('.section-title a[href="#/membership"]');
  assert.match(d.find('.creator-preview-bar').textContent,/Learner preview: Alex Morgan/);
  await d.click('.creator-preview-bar [data-action="creator-return"]');
  assert.equal(d.state().previewMemberId,null);assert.ok(d.has('[data-action="admin-new-course"]'));
 }
});

test('specific learner preview survives refresh and route changes without replacing the creator identity',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/members'});
 await d.click('[data-action="admin-member"][data-id="sam"]');await d.click('[data-action="admin-preview-member"]');
 assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,'sam');
 await d.go('#/learn/visceral-gerd/relationships');assert.match(d.find('#main').textContent,/A space for the real lesson/);
 await d.go('#/learn/head-neck/connections');assert.match(d.find('#main').textContent,/Full lesson locked/);
 const restored=createDemo({session:'admin',hash:'#/membership',seed:d.state()});
 assert.match(restored.find('.creator-preview-bar').textContent,/Sam Taylor/);
 await restored.click('.nav-actions [data-action="creator-return"]');assert.equal(restored.state().previewMemberId,null);
 await restored.go('#/admin/members');await restored.click('[data-action="admin-member"][data-id="alex"]');
 await restored.click('[data-action="admin-preview-member"]');await restored.go('#/admin/pricing');
 assert.equal(restored.state().previewMemberId,null);assert.ok(restored.has('#admin-pricing-form'));
 await restored.click('[data-action="logout"]');assert.equal(restored.state().session,null);assert.equal(restored.state().previewMemberId,null);
 assert.ok(!restored.has('[data-action="creator-return"]'));
});

test('learner price and creator controls remain unavailable to non-admin identities',async()=>{
 for(const session of [null,'alex','jordan','sam']){
  const seed=initialState();seed.previewMemberId='sam';
  const d=createDemo({session,hash:'#/admin/pricing',seed});
  assert.ok(!d.has('#admin-pricing-form'));assert.ok(!d.has('[data-action="creator-return"]'));
  assert.match(d.find('#main').textContent,/Switch to Rouso/);
 }
 const state=initialState();state.session='alex';state.previewMemberId='sam';
 assert.equal(learningUser(state).id,'alex');state.session='admin';
 assert.equal(currentUser(state).role,'admin');assert.equal(learningUser(state).id,'sam');
});

test('creator guest preview and guest sign-in keep a direct return route and correct learner access',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/overview'});
 await d.click('.admin-sidebar [data-action="creator-preview"]');
 await d.select('#creator-preview-person','guest');assert.equal(d.state().session,'admin');
 await d.go('#/learn/liver/notes');assert.match(d.find('#main').textContent,/Full lesson locked/);
 assert.match(d.find('.creator-preview-bar').textContent,/Learner preview: Guest/);
 await d.go('#/learn/neurovascular/overview');await d.click('[data-action="complete-lesson"]');
 await d.click('[data-action="select-account"][data-id="alex"]');
 assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,'alex');
 assert.deepEqual(d.state().progress.alex.neurovascular,['overview']);
 await d.click('[data-action="demo-controls"]');await d.select('#demo-person','');await d.click('[data-action="apply-person"]');
 assert.equal(d.state().session,'admin');assert.equal(d.state().previewMemberId,'guest');
 await d.go('#/membership');await d.click('.creator-preview-bar [data-action="creator-return"]');
 assert.equal(d.state().previewMemberId,null);assert.ok(d.has('[data-action="admin-new-course"]'));
});

async function setCoursePrice(d,value,currency='CAD',id='visceral-gerd'){
 await d.go('#/admin/courses');await d.click(`[data-action="admin-edit-course"][data-id="${id}"]`);
 await d.input('#admin-course-form [name="price"]',value);await d.select('#admin-course-form [name="currency"]',currency);
 await d.submit('#admin-course-form');
}

test('edited course price reaches catalog, detail, checkout and orders while earlier orders keep their amount',async()=>{
 const seed=initialState();seed.members.find(member=>member.id==='jordan').subscription=null;
 const d=createDemo({session:'admin',hash:'#/admin/courses',seed});
 await setCoursePrice(d,'129.95','USD');
 assert.deepEqual(d.state().courses.find(c=>c.id==='visceral-gerd').price,{amountMinor:12995,currency:'USD'});
 assert.match(d.find('.admin-table').textContent,/USD\s*129\.95/);
 await d.click('.nav-actions [data-action="creator-preview"]');await d.go('#/courses');
 assert.match(d.find('.course-art[href="#/course/visceral-gerd"]').closest('.course-card').textContent,amount(12995));
 await d.go('#/course/visceral-gerd');assert.match(d.find('.course-pricing').textContent,/USD\s*129\.95/);
 await d.click('[data-action="buy-course"]');assert.match(d.find('.checkout-summary').textContent,/USD\s*129\.95/);
 await d.click('[data-action="confirm-checkout"]');const firstOrder=d.state().orders[0];
 assert.equal(firstOrder.amountMinor,12995);assert.equal(firstOrder.currency,'USD');assert.equal(firstOrder.userId,'alex');
 await d.click('.nav-actions [data-action="creator-return"]');await setCoursePrice(d,'159.00','CAD');
 assert.deepEqual(d.state().orders[0],firstOrder);
 await d.go('#/admin/members');await d.click('[data-action="admin-member"][data-id="jordan"]');await d.click('[data-action="admin-preview-member"]');
 await d.go('#/course/visceral-gerd');await d.click('[data-action="buy-course"]');assert.match(d.find('.checkout-summary').textContent,/CAD\s*159\.00/);
 await d.click('[data-action="confirm-checkout"]');assert.equal(d.state().orders[0].amountMinor,15900);
 assert.deepEqual(d.state().orders[1],firstOrder);
 assert.ok(d.state().audit.some(a=>a.action==='Course price updated'));
 const restored=createDemo({session:'alex',hash:'#/course/visceral-gerd',seed:d.state()});
 assert.match(restored.find('.course-pricing').textContent,/CAD\s*159\.00/);
});

test('membership monthly and annual prices persist and reach the learner plans and simulated checkout',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/overview'});
 await d.click('.admin-sidebar a[href="#/admin/pricing"]');
 await d.input('#admin-pricing-form [name="monthly"]','19.99');await d.input('#admin-pricing-form [name="annual"]','199.00');
 await d.select('#admin-pricing-form [name="currency"]','CAD');await d.submit('#admin-pricing-form');
 assert.deepEqual(d.state().membershipPricing,{monthly:{amountMinor:1999,currency:'CAD'},annual:{amountMinor:19900,currency:'CAD'}});
 await d.click('.nav-actions [data-action="creator-preview"]');await d.go('#/membership');
 assert.match(d.find('.featured-plan .plan-price').textContent,/CAD\s*19\.99/);
 await d.click('[data-action="billing"][data-kind="annual"]');assert.match(d.find('.featured-plan .plan-price').textContent,/CAD\s*199\.00/);
 await d.click('[data-action="subscribe"]');assert.match(d.find('.checkout-summary').textContent,/CAD\s*199\.00/);
 await d.click('[data-action="confirm-checkout"]');const subscription=d.state().members[0].subscription,order=d.state().orders[0];
 assert.equal(order.amountMinor,19900);assert.equal(order.currency,'CAD');assert.equal(subscription.plan,'annual');
 await d.click('.nav-actions [data-action="creator-return"]');await d.go('#/admin/pricing');
 await d.input('#admin-pricing-form [name="annual"]','249.00');await d.submit('#admin-pricing-form');
 assert.deepEqual(d.state().members[0].subscription,subscription);assert.deepEqual(d.state().orders[0],order);
 const restored=createDemo({session:'alex',hash:'#/membership',seed:d.state()});
 await restored.click('[data-action="billing"][data-kind="annual"]');assert.match(restored.find('.featured-plan .plan-price').textContent,/CAD\s*249\.00/);
});

test('invalid and unset prices do not corrupt saved amounts or turn free content into a paid course',async()=>{
 const d=createDemo({session:'admin',hash:'#/admin/courses'});
 await setCoursePrice(d,'50.25');const original=d.state().courses.find(c=>c.id==='visceral-gerd').price;
 await setCoursePrice(d,'10.999');assert.match(d.find('#admin-course-error').textContent,/two decimal/);
 assert.deepEqual(d.state().courses.find(c=>c.id==='visceral-gerd').price,original);await d.click('[data-action="close-modal"]');
 await setCoursePrice(d,'');assert.equal(d.state().courses.find(c=>c.id==='visceral-gerd').price,null);
 await d.click('[data-action="admin-edit-course"][data-id="visceral-gerd"]');
 await d.select('#admin-course-form [name="access"]','free');assert.equal(d.find('.admin-pricing-fields').disabled,true);
 await d.submit('#admin-course-form');assert.equal(d.state().courses.find(c=>c.id==='visceral-gerd').price,null);
 await d.click('.nav-actions [data-action="creator-preview"]');await d.go('#/course/visceral-gerd');
 assert.ok(!d.has('[data-action="buy-course"]'));assert.ok(!d.has('.course-pricing'));
 await d.click('.nav-actions [data-action="creator-return"]');await d.go('#/admin/pricing');
 await d.input('#admin-pricing-form [name="monthly"]','20.00');await d.input('#admin-pricing-form [name="annual"]','-1');
 await d.submit('#admin-pricing-form');assert.match(d.find('#admin-pricing-error').textContent,/price/);
 assert.equal(d.state().membershipPricing,undefined);
});

test('price parsing uses whole cents, rejects invalid values and supports legacy unpriced demos',()=>{
 assert.deepEqual(parsePrice('0.29','CAD'),{amountMinor:29,currency:'CAD'});
 assert.deepEqual(parsePrice('999999.99','USD'),{amountMinor:99999999,currency:'USD'});
 assert.equal(parsePrice('','CAD'),null);assert.equal(parsePrice('  ','CAD'),null);
 for(const value of ['0','-1','1.001','1e2','Infinity','NaN','1000000','9'.repeat(400)])assert.throws(()=>parsePrice(value));
 assert.throws(()=>parsePrice('1','XXX'));assert.equal(coursePrice({access:'public',price:parsePrice('10')}),null);
 const state=initialState();const order=simulateCheckout(state,'alex','course','head-neck');
 assert.equal(order.amountMinor,null);assert.equal(order.currency,null);assert.equal(formatPrice(null),'Price to be confirmed');
});
