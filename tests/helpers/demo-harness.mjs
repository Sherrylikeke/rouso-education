import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {parseHTML,Event} from '../vendor/linkedom.mjs';
import {initialState} from '../../src/store.mjs';

// A real HTML DOM/event simulation, not a browser or a CSS layout engine.
// No network, browser driver or operating-system UI is used.
export const actionCoverage=new Set();
export function createDemo({session=null,hash='#/',seed,blockedStorage=false,exportFile,designPreference}={}){
 const html=readFileSync(new URL(exportFile?'../../'+exportFile:'../../dist/index.html',import.meta.url),'utf8');
 const code=html.match(/<script type="module">([\s\S]*)<\/script>/)[1];
 const {document,window:domWindow}=parseHTML(html.replace(/<script[\s\S]*?<\/script>/g,''));
 let active=document.body;
 Object.defineProperty(document,'activeElement',{get:()=>active});
 const proto=domWindow.HTMLElement.prototype;
 proto.focus=function(){active=this;};
 proto.setSelectionRange=function(start,end){this.selectionStart=start;this.selectionEnd=end;};
 proto.getClientRects=function(){return this.closest('.hidden')?[]:[{width:1,height:1}];};
 if(!Object.getOwnPropertyDescriptor(proto,'files'))Object.defineProperty(proto,'files',{configurable:true,get(){return this._files||[];},set(value){this._files=value;}});
 // LinkeDOM exposes checkboxes as attribute nodes, so supply the native state
 // property used by the app; no checked/validation logic is injected into app code.
 if(!Object.getOwnPropertyDescriptor(domWindow.HTMLInputElement.prototype,'checked'))Object.defineProperty(domWindow.HTMLInputElement.prototype,'checked',{configurable:true,get(){return this.hasAttribute('checked');},set(value){this.toggleAttribute('checked',Boolean(value));}});
 const original=seed||initialState();original.session=session;
 const storage=new Map([['rouso-demo-v1',JSON.stringify(original)]]);
 if(designPreference)storage.set('rouso-design-v1',designPreference);
 const localStorage={getItem:key=>{if(blockedStorage)throw Error('blocked');return storage.get(key)||null;},setItem:(key,value)=>{if(blockedStorage)throw Error('blocked');storage.set(key,value);}};
 const listeners=new Map();let currentHash=hash;let scrollCount=0;
 const location={get hash(){return currentHash;},set hash(next){if(next===currentHash)return;currentHash=next;queueMicrotask(()=>{for(const listener of listeners.get('hashchange')||[])listener({type:'hashchange'});});}};
 const window={localStorage,location,document,addEventListener:(type,fn)=>{if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push(fn);},scrollTo(){scrollCount++;}};
 class FormData {
  constructor(form){this.entries=[];for(const el of form.querySelectorAll('input[name],textarea[name],select[name]')){if(el.disabled||['file','button','submit'].includes(el.type))continue;if(['checkbox','radio'].includes(el.type)&&!el.checked)continue;this.entries.push([el.name,el.value??el.textContent]);}}
  get(name){return this.entries.find(e=>e[0]===name)?.[1]??null;}
 }
 let timer=0;
 const context=vm.createContext({window,document,location,FormData,crypto:webcrypto,structuredClone,Date,Intl,console,setTimeout:()=>++timer,clearTimeout(){}});
 new vm.Script(code).runInContext(context,{timeout:2000});
 const find=selector=>{const el=document.querySelector(selector);if(!el)throw Error(`Missing element: ${selector} on ${location.hash}`);return el;};
 const flush=async()=>{await Promise.resolve();await Promise.resolve();};
 const click=async(selector)=>{const el=typeof selector==='string'?find(selector):selector;if(el.closest('#app')&&document.querySelector('#app').inert)throw Error('Attempted to click inert background');if(el.disabled)return;const target=el.closest('[data-action]');if(target)actionCoverage.add(target.dataset.action);const event=new Event('click',{bubbles:true,cancelable:true});el.dispatchEvent(event);const anchor=el.closest('a[href]');if(anchor&&!event.defaultPrevented){const href=anchor.getAttribute('href');if(href?.startsWith('#/'))location.hash=href;}if(el.localName==='summary'&&!event.defaultPrevented)el.parentElement.toggleAttribute('open');await flush();};
 const input=async(selector,value)=>{const el=find(selector);el.value=value;el.selectionStart=String(value).length;el.dispatchEvent(new Event('input',{bubbles:true}));await flush();};
 const select=async(selector,value)=>{const el=find(selector);const options=[...el.querySelectorAll('option')];for(const option of options)option.removeAttribute('selected');const chosen=options.find(option=>option.value===value);if(!chosen)throw Error(`No option ${value} for ${selector}`);chosen.setAttribute('selected','');el.dispatchEvent(new Event('change',{bubbles:true}));await flush();};
 const submit=async(selector)=>{find(selector).dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));await flush();};
 const files=async(selector,files)=>{const el=find(selector);el.files=files;el.dispatchEvent(new Event('change',{bubbles:true}));await flush();};
 const key=async(selector,key,shiftKey=false)=>{const el=find(selector);const event=new Event('keydown',{bubbles:true,cancelable:true});event.key=key;event.shiftKey=shiftKey;el.dispatchEvent(event);await flush();return event;};
 return {document,window,find,click,input,select,submit,files,key,flush,go:async(path)=>{location.hash=path;await flush();},state:()=>JSON.parse(storage.get('rouso-demo-v1')),text:()=>document.body.textContent,html:()=>find('#app').innerHTML,hash:()=>location.hash,scrollCount:()=>scrollCount,has:selector=>Boolean(document.querySelector(selector))};
}
