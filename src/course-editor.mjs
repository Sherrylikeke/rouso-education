import {accessLabels,normalizeCourseAccess,isPaidCourse} from './data.mjs';
import {priceCurrencies,parsePrice,coursePrice,priceInput} from './pricing.mjs';

// File selections are metadata only. No file bytes or object URLs are persisted.
const maxFileSize=500*1024*1024;
function fileMetadata(file,kind){
 const video=kind==='video';
 const extension=video?/\.(mp4|webm|mov)$/i:/\.pdf$/i;
 const types=video?['','video/mp4','video/webm','video/quicktime']:['','application/pdf'];
 if(!extension.test(file.name)||!types.includes(file.type||'')||!Number.isFinite(file.size)||file.size<0||file.size>maxFileSize){
  throw new Error(video?'Select MP4, WebM or MOV videos up to 500 MB each.':'Select PDF files up to 500 MB each.');
 }
 return {id:crypto.randomUUID(),name:file.name,size:file.size,type:file.type||'',selectedAt:new Date().toISOString()};
}
const fileKey=file=>JSON.stringify([file.name,file.size,file.type||'']);
const titleFromFile=name=>name.replace(/\.[^.]+$/,'').replace(/^\d+[\s._-]+/,'').replace(/[_-]+/g,' ').trim().slice(0,140)||'Untitled session';

export function createCourseEditor(ctx){
 const {state,user,esc,icon,toast,persist,render,modal,closeModal}=ctx;
 const field=(label,content,hint='')=>`<label class="form-field">${label}${content}${hint?`<small>${hint}</small>`:''}</label>`;
 const options=(values,current)=>values.map(([value,label])=>`<option value="${value}" ${value===current?'selected':''}>${label}</option>`).join('');
 const currencies=currency=>options(priceCurrencies.map(code=>[code,code]),currency||'CAD');
 let media=new Map();
 const admin=()=>user()?.role==='admin';
 function message(text){document.querySelector('#admin-course-error').textContent=text;}
 function renumber(){
  const rows=[...document.querySelectorAll('.admin-lesson-field')];
  rows.forEach((row,index)=>{
   row.querySelector('[data-session-number]').textContent=`Session ${index+1}`;
   row.querySelector('[data-action="admin-session-up"]').disabled=index===0;
   row.querySelector('[data-action="admin-session-down"]').disabled=index===rows.length-1;
  });
  document.querySelector('#admin-session-count').textContent=`${rows.length} ${rows.length===1?'session':'sessions'}`;
 }
 function showMedia(row){
  const value=media.get(row.dataset.id)||{video:null,resources:[]};
  row.querySelector('.session-video-name').textContent=value.video?`Selected video: ${value.video.name}`:'No video selected yet.';
  row.querySelector('[data-action="admin-remove-video"]').hidden=!value.video;
  row.querySelector('.session-resource-files').innerHTML=value.resources.map(file=>`<div><span>${esc(file.name)}</span><button class="btn ghost small" type="button" data-action="admin-remove-session-resource" data-id="${esc(file.id)}">Remove PDF</button></div>`).join('')||'<p class="tiny muted">No session PDFs selected.</p>';
 }
 function sessionFields(lesson){
  const id=lesson.id||crypto.randomUUID();
  media.set(id,{video:lesson.video?{...lesson.video}:null,resources:(lesson.resources||[]).map(file=>({...file}))});
  return `<fieldset class="admin-lesson-field" data-id="${esc(id)}"><legend data-session-number>Session</legend><div class="admin-form-grid">${field('Session title',`<input name="lessonTitle" required maxlength="140" value="${esc(lesson.title||'')}" placeholder="For example: Introduction and learning goals">`,'Shown in the course outline and at the top of this class.')}${field('Planned minutes',`<input name="lessonMinutes" type="number" min="1" max="600" required value="${lesson.minutes||5}">`,'Set manually in this demo.')}</div>${field('Session introduction',`<textarea name="lessonDescription" rows="3" maxlength="2400" placeholder="Explain what this class covers and what the learner will explore.">${esc(lesson.description||'')}</textarea>`,'Shown below this session in the outline and in its Overview tab.')}<label class="admin-checkbox"><input name="lessonPreview" type="checkbox" ${lesson.preview?'checked':''}> Free preview</label><div class="session-media"><h4>Session video</h4><p class="session-video-name tiny"></p>${field('Select or replace this video',`<input type="file" name="lessonVideo" accept="video/mp4,video/webm,video/quicktime">`,'One video per session. MP4, WebM or MOV; maximum 500 MB.')}<button type="button" class="btn ghost small" data-action="admin-remove-video">Remove video</button><h4>Session resources</h4>${field('Add PDFs for this session',`<input type="file" name="lessonResources" accept="application/pdf" multiple>`)}<div class="session-resource-files"></div></div><div class="actions session-order"><button type="button" class="btn outline small" data-action="admin-session-up">Move up</button><button type="button" class="btn outline small" data-action="admin-session-down">Move down</button><button type="button" class="btn ghost small" data-action="admin-remove-lesson">Remove session</button></div></fieldset>`;
 }
 function priceFields(c){
  const paid=isPaidCourse(c||{access:'paid'}),price=coursePrice(c);
  return `<fieldset class="admin-pricing-fields" ${paid?'':'disabled'}><legend>Single-course purchase price</legend><div class="admin-form-grid">${field('Amount',`<input name="price" type="number" inputmode="decimal" min="0.01" max="999999.99" step="0.01" placeholder="Not set" value="${priceInput(price)}">`)}${field('Currency',`<select name="currency">${currencies(price?.currency)}</select>`)}</div><p class="tiny muted">Members can access every published course. Non-members can buy this complete course at the price above. Leave blank while the price is unconfirmed. Free content has no purchase price.</p></fieldset>`;
 }
 function open(id){
  const c=id?state.courses.find(course=>course.id===id):null;if(id&&!c)return;
  closeModal();
  media=new Map();
  const lessons=c?.lessons||[{id:crypto.randomUUID(),title:'',description:'',minutes:5,preview:true}];
  modal(c?'Edit your course.':'Create your next course.',`<form id="admin-course-form" data-id="${esc(id||'')}"><div class="note editor-intro"><strong>Build one course from several sessions.</strong><p>First describe the whole course. Then add each class, its introduction and its video. You can add sessions manually or select several videos together.</p></div><section class="course-editor-section"><div class="editor-step">1</div><h3>Course information</h3><p class="tiny muted">These fields describe the whole course and appear on its public course page.</p>${field('Course title',`<input name="title" value="${esc(c?.title||'')}" required maxlength="140" placeholder="Name the complete course">`,'The main title at the top of the course page.')}${field('Course label',`<input name="eyebrow" value="${esc(c?.eyebrow||'')}" maxlength="100" placeholder="For example: Anatomy foundations">`,'The small heading above the course title. Optional.')}${field('Short course summary',`<textarea name="description" rows="3" required maxlength="1200" placeholder="Introduce the course in two or three sentences.">${esc(c?.description||'')}</textarea>`,'Shown below the course title and on course cards.')}${field('Full course introduction',`<textarea name="introduction" rows="5" maxlength="8000" placeholder="Describe the course, who it is for and what learners should know before starting.">${esc(c?.introduction||'')}</textarea>`,'Shown in About this course. Optional.')}${field('Learning outcomes - one per line',`<textarea name="outcomes" rows="3" required maxlength="1600" placeholder="What should the learner understand after this course?">${esc((c?.outcomes||[]).join('\n'))}</textarea>`,'Shown as the bullet points under What you will explore.')}<div class="admin-form-grid">${field('Topic',`<select name="category">${options([['Head & neck','Head & neck'],['Visceral anatomy','Visceral anatomy'],['Neurovascular','Neurovascular']],c?.category||'Head & neck')}</select>`)}${field('Level',`<select name="level">${options([['Foundational','Foundational'],['Intermediate','Intermediate'],['Advanced','Advanced']],c?.level||'Foundational')}</select>`)}</div>${field('Availability',`<select name="access">${options(Object.entries(accessLabels),normalizeCourseAccess(c?.access||'paid'))}</select>`,'Paid courses all support membership access or a single-course purchase.')}${priceFields(c)}</section><section class="course-editor-section"><div class="editor-step">2</div><h3>Sessions / Classes</h3><p>Each session has its own title, introduction, video and optional PDFs. Use Move up / Move down to set the learning order.</p><div class="batch-video-panel">${field('Add multiple videos',`<input id="admin-batch-videos" name="batchVideos" type="file" accept="video/mp4,video/webm,video/quicktime" multiple>`,'Select several files at once. One session is created per video, ordered by filename. Edit the suggested titles and introductions below.')}<p class="tiny note">Demo file selection records metadata only. It does not upload, store or play video contents. MP4, WebM or MOV; maximum 500 MB per video.</p><p id="admin-batch-status" role="status"></p></div><p id="admin-session-count" class="tiny muted"></p><div id="admin-lesson-fields">${lessons.map(sessionFields).join('')}</div><button type="button" class="btn outline small" data-action="admin-add-lesson">${icon('plus',15)} Add session manually</button></section><section class="course-editor-section"><div class="editor-step">3</div><h3>Course resources & publishing</h3>${field('PDFs for the whole course',`<input type="file" name="assets" accept="application/pdf" multiple>`,'Optional. These resources belong to the entire course. Session PDFs are added inside the relevant session. Only file metadata is recorded in this demo.')}${c?.assets?.length?`<p class="note">Previously saved course files: ${c.assets.map(file=>esc(file.name)).join(', ')}</p>`:''}${field('Publication',`<select name="status">${options([['draft','Draft - hidden'],['published','Published']],c?.status||'draft')}</select>`,'Drafts are hidden from learners. Saving Published updates this browser demo only.')}<p id="admin-course-error" class="form-error" role="alert"></p><div class="actions"><button class="btn primary" type="submit">Save course</button><button class="btn outline" type="button" data-action="close-modal">Cancel</button></div></section></form>`,{wide:true,onClose:()=>{media=new Map();}});
  document.querySelectorAll('.admin-lesson-field').forEach(showMedia);renumber();
 }
 function batch(files){
  const selected=[...files].map(file=>fileMetadata(file,'video')).sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
  const known=new Set([...media.values()].filter(value=>value.video).map(value=>fileKey(value.video)));
  let added=0,skipped=0;
  for(const video of selected){
   if(known.has(fileKey(video))){skipped++;continue;}
   let row=[...document.querySelectorAll('.admin-lesson-field')].find(row=>!row.querySelector('[name="lessonTitle"]').value.trim()&&!row.querySelector('[name="lessonDescription"]').value.trim()&&!media.get(row.dataset.id)?.video&&!media.get(row.dataset.id)?.resources.length);
   if(!row){document.querySelector('#admin-lesson-fields').insertAdjacentHTML('beforeend',sessionFields({title:titleFromFile(video.name),minutes:5,preview:false}));row=document.querySelector('.admin-lesson-field:last-child');}
   row.querySelector('[name="lessonTitle"]').value=titleFromFile(video.name);
   media.get(row.dataset.id).video=video;showMedia(row);known.add(fileKey(video));added++;
  }
  renumber();document.querySelector('#admin-batch-status').textContent=`${added} ${added===1?'session':'sessions'} added${skipped?`; ${skipped} already-selected ${skipped===1?'video':'videos'} skipped`:''}. Review each title, introduction and planned duration before saving.`;
 }
 function handle(action,el){
  if(!['admin-new-course','admin-edit-course','admin-add-lesson','admin-remove-lesson','admin-session-up','admin-session-down','admin-remove-video','admin-remove-session-resource'].includes(action))return false;
  if(!admin())return true;
  if(action==='admin-new-course'){open();return true;}
  if(action==='admin-edit-course'){open(el.dataset.id);return true;}
  if(action==='admin-add-lesson'){
   document.querySelector('#admin-lesson-fields').insertAdjacentHTML('beforeend',sessionFields({minutes:5,preview:false}));
   showMedia(document.querySelector('.admin-lesson-field:last-child'));renumber();return true;
  }
  const row=el.closest('.admin-lesson-field');if(!row)return true;
  if(action==='admin-remove-lesson'){media.delete(row.dataset.id);row.remove();renumber();return true;}
  if(action==='admin-remove-video'){media.get(row.dataset.id).video=null;showMedia(row);return true;}
  if(action==='admin-remove-session-resource'){const value=media.get(row.dataset.id);value.resources=value.resources.filter(file=>file.id!==el.dataset.id);showMedia(row);return true;}
  const sibling=action==='admin-session-up'?row.previousElementSibling:row.nextElementSibling;
  if(sibling){if(action==='admin-session-up')row.parentElement.insertBefore(row,sibling);else row.parentElement.insertBefore(sibling,row);renumber();}
  return true;
 }
 function save(form){
  try{
   const f=new FormData(form),existing=state.courses.find(course=>course.id===form.dataset.id);
   const rows=[...form.querySelectorAll('.admin-lesson-field')];if(!rows.length)throw new Error('Add at least one session.');
   const lessons=rows.map(row=>({...(existing?.lessons.find(lesson=>lesson.id===row.dataset.id)||{}),id:row.dataset.id,title:row.querySelector('[name="lessonTitle"]').value.trim(),description:row.querySelector('[name="lessonDescription"]').value.trim(),minutes:Number(row.querySelector('[name="lessonMinutes"]').value),preview:row.querySelector('[name="lessonPreview"]').checked,...structuredClone(media.get(row.dataset.id)||{video:null,resources:[]})}));
   if(lessons.some(lesson=>!lesson.title||lesson.title.length>140||lesson.description.length>2400||!Number.isInteger(lesson.minutes)||lesson.minutes<1||lesson.minutes>600))throw new Error('Every session needs a title and a planned duration from 1 to 600 minutes. Keep introductions under 2,400 characters.');
   const title=String(f.get('title')||'').trim(),description=String(f.get('description')||'').trim(),introduction=String(f.get('introduction')||'').trim(),outcomes=String(f.get('outcomes')||'').split(/\r?\n/).map(value=>value.trim()).filter(Boolean);
   if(!title||!description||!outcomes.length)throw new Error('Add a course title, short summary and at least one learning outcome.');
   if(title.length>140||description.length>1200||introduction.length>8000)throw new Error('Shorten the course title, summary or full introduction to the displayed limits.');
   const access=String(f.get('access')),status=String(f.get('status'));if(!Object.hasOwn(accessLabels,access)||!['draft','published'].includes(status))throw new Error('Choose valid availability and publication settings.');
   const price=isPaidCourse({access})?parsePrice(f.get('price'),String(f.get('currency'))):null;
   const newAssets=[...form.querySelector('[name="assets"]').files].map(file=>fileMetadata(file,'pdf'));
   const priceChanged=JSON.stringify(existing?.price??null)!==JSON.stringify(price);
   const course={...(existing||{}),id:existing?.id||crypto.randomUUID(),title,description,introduction,eyebrow:String(f.get('eyebrow')||'').trim()||'THE COURSE COLLECTION',category:String(f.get('category')),level:String(f.get('level')),access,status,price,outcomes,lessons,color:existing?.color||'sage',art:existing?.art||'head',source:newAssets[0]?.name||existing?.source||'Instructor resource placeholder',assets:[...(existing?.assets||[]),...newAssets],updated:new Date().toISOString().slice(0,10)};
   if(existing)Object.assign(existing,course);else state.courses.push(course);
   ctx.audit(existing?'Course updated':'Course created',`${title} - ${lessons.length} sessions - ${status}`);
   if(priceChanged)ctx.audit('Course price updated',`${title}: new simulated checkouts only. Existing orders are unchanged.`);
   const fileCount=newAssets.length+lessons.reduce((count,lesson)=>count+(lesson.video?1:0)+lesson.resources.length,0);
   if(fileCount)ctx.audit('File metadata selected',`${title}: ${fileCount} file references. No file contents stored.`);
   persist();closeModal();render();toast('Demo course and sessions saved.');
  }catch(error){message(error.message);}
 }
 document.addEventListener('change',event=>{
  if(!admin()||!event.target.closest('#admin-course-form'))return;
  try{
   message('');const input=event.target;
   if(input.name==='access'){document.querySelector('.admin-pricing-fields').disabled=!isPaidCourse({access:input.value});return;}
   if(input.id==='admin-batch-videos'){batch(input.files);input.value='';return;}
   const row=input.closest('.admin-lesson-field');if(!row||!['lessonVideo','lessonResources'].includes(input.name))return;
   const value=media.get(row.dataset.id);
   if(input.name==='lessonVideo'&&input.files.length)value.video=fileMetadata(input.files[0],'video');
   if(input.name==='lessonResources'){
    const files=[...input.files].map(file=>fileMetadata(file,'pdf'));
    const known=new Set(value.resources.map(fileKey));for(const file of files){if(!known.has(fileKey(file))){value.resources.push(file);known.add(fileKey(file));}}
   }
   showMedia(row);input.value='';
  }catch(error){message(error.message);}
 });
 return {open,handle,save};
}
