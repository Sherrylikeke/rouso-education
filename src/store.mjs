import { seedCourses, seedMembers, normalizeCourseAccess, isPaidCourse } from './data.mjs';
import { coursePrice, membershipPrice } from './pricing.mjs';
const KEY='rouso-demo-v1';
export function initialState(){return {version:1,courses:structuredClone(seedCourses),members:structuredClone(seedMembers),session:null,progress:{},saved:{},audit:[],orders:[]};}
export function loadState(storage){try{const parsed=JSON.parse(storage.getItem(KEY));if(parsed?.version===1&&Array.isArray(parsed.courses)&&Array.isArray(parsed.members)&&parsed.progress&&parsed.saved&&Array.isArray(parsed.audit)&&Array.isArray(parsed.orders)){parsed.courses=parsed.courses.map(course=>({...course,access:normalizeCourseAccess(course.access)}));return parsed;}}catch{}return initialState();}
export function saveState(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export function currentUser(state){return state.session==='admin'?{id:'admin',name:'Rouso Studio',role:'admin'}:state.members.find(m=>m.id===state.session)||null;}
export function learningUser(state){const actor=currentUser(state);if(actor?.role!=='admin'||!state.previewMemberId)return actor;if(state.previewMemberId==='guest')return null;return state.members.find(m=>m.id===state.previewMemberId)||actor;}
export function subscriptionActive(user,now=Date.now()){return ['active','canceling'].includes(user?.subscription?.status)&&Date.parse(user.subscription.endsAt)>now;}
export function addMonths(date,count){const d=new Date(date);const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+count);const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,last));return d.toISOString();}
export function simulateCheckout(state,userId,kind,courseId,now=Date.now()){
 const member=state.members.find(m=>m.id===userId);if(!member)throw new Error('Select a learner account first.');
 if(kind==='course'){const course=state.courses.find(c=>c.id===courseId&&c.status==='published');if(!course||!isPaidCourse(course))throw new Error('This course is not available for individual purchase.');if(!member.purchases.includes(courseId))member.purchases.push(courseId);}
 else if(['monthly','annual'].includes(kind)){member.subscription={status:'active',endsAt:addMonths(now,kind==='annual'?12:1),plan:kind};}
 else throw new Error('Choose a valid access option.');
 const price=kind==='course'?coursePrice(state.courses.find(c=>c.id===courseId)):membershipPrice(state,kind);
 const order={id:crypto.randomUUID(),userId,kind,courseId:kind==='course'?courseId:null,amountMinor:price?.amountMinor??null,currency:price?.currency??null,createdAt:new Date(now).toISOString(),status:'simulated'};state.orders.unshift(order);return order;
}
