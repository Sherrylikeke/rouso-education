// Presentation preferences are separate from accounts and course entitlements.
export const designOptions = [
  {
    "id": "academy",
    "letter": "A",
    "name": "Professional Academy",
    "label": "Academy",
    "subtitle": "Clear and structured",
    "description": "A clear, confident learning platform with blue and white sections, straightforward navigation and a structured course collection.",
    "reference": "Coursera / Medbridge",
    "type": "Clean headings | Blue and white | Three-column courses",
    "color": "#174ec4"
  },
  {
    "id": "studio",
    "letter": "B",
    "name": "Instructor Studio",
    "label": "Studio",
    "subtitle": "Meet the educator first",
    "description": "An instructor-led experience. A dark opening section and portrait introduce Rouso, while bright course pages keep the learning experience easy to follow.",
    "reference": "MasterClass",
    "type": "Bold headings | Dark opening | Instructor focus",
    "color": "#b52e4c"
  },
  {
    "id": "editorial",
    "letter": "C",
    "name": "The Learning Journal",
    "label": "Journal",
    "subtitle": "Thoughtful and editorial",
    "description": "A calm, considered education brand with generous serif headings, burgundy accents and horizontal course cards inspired by a professional journal.",
    "reference": "Medbridge",
    "type": "Serif headings | Burgundy accents | Horizontal courses",
    "color": "#862641"
  },
  {
    "id": "momentum",
    "letter": "D",
    "name": "Everyday Momentum",
    "label": "Momentum",
    "subtitle": "Built for a regular learning habit",
    "description": "An approachable, app-like experience with prominent buttons, topic shortcuts and compact learning cards for an evolving membership collection.",
    "reference": "Peloton / Keep",
    "type": "Bold headings | Green accents | Learning cards",
    "color": "#086350"
  },
  {
    "id": "classic",
    "letter": "E",
    "name": "Original Light",
    "label": "Original Light",
    "subtitle": "The original light direction",
    "description": "The original layout with a white background, teal buttons, italic headline and rounded anatomy illustration. Original fonts and text sizes are preserved.",
    "reference": "Original Rouso source design",
    "type": "Light background | Original teal palette | Original typography",
    "color": "#217667"
  },
  {
    "id": "classic-dark",
    "letter": "F",
    "name": "Original Dark",
    "label": "Original Dark",
    "subtitle": "The original layout in a dark appearance",
    "description": "The original layout with a dark background, teal buttons and a white navigation bar. Original fonts and text sizes are preserved for a direct comparison with Original Light.",
    "reference": "Original layout with dark appearance",
    "type": "Dark background | Teal buttons | Original typography",
    "color": "#217667"
  }
];
const isOriginal = id => id==='classic'||id==='classic-dark';
const valid = value => designOptions.some(d=>d.id===value);
export function createDesignPreferences(storage){
 let selected='academy',large=false;
 try {const stored=storage?.getItem('rouso-design-v1');if(valid(stored))selected=stored;large=storage?.getItem('rouso-reading-v1')==='large';}catch{}
 const initial=document.documentElement?.getAttribute('data-initial-design');
 if(valid(initial))selected=initial;
 const query=String(location.search||'').match(/[?&]design=([^&#]+)/)?.[1];
 if(valid(query))selected=query;
 function apply(){document.querySelector('#design-theme')?.setAttribute('media',isOriginal(selected)?'not all':'all');document.documentElement?.setAttribute('data-design',selected);document.documentElement?.setAttribute('data-reading',large?'large':'comfortable');}
 apply();
 return {current:()=>selected,large:()=>large,select(value){if(!valid(value))return false;selected=value;try{storage?.setItem('rouso-design-v1',value);}catch{}apply();return true;},toggleReading(){large=!large;try{storage?.setItem('rouso-reading-v1',large?'large':'comfortable');}catch{}apply();}};
}
export function designToolbar(preferences){return `<aside class='design-toolbar' aria-label='Design preview controls'><div class='design-toolbar-inner'><a class='design-index' href='#/designs'>Compare six designs</a><div class='design-switches' role='group' aria-label='Choose a visual design'>${designOptions.map(d=>`<button type='button' data-action='design-select' data-design='${d.id}' aria-pressed='${preferences.current()===d.id}' title='${d.name}'><span class='design-dot ${d.id}' aria-hidden='true'></span>${d.letter}<span class='design-switch-label'> ${d.label}</span></button>`).join('')}</div><button class='reading-toggle' type='button' data-action='reading-toggle' ${isOriginal(preferences.current())?'disabled':''} aria-pressed='${!isOriginal(preferences.current())&&preferences.large()}'>Aa <span>${isOriginal(preferences.current())?'Original text size':preferences.large()?'Standard text':'Larger text'}</span></button></div></aside>`;}
export function designGallery(preferences,art){return `<div class='container design-gallery' lang='en'><div class='design-gallery-head'><div class='eyebrow'>Rouso Education &middot; Design review</div><h1>Explore the possibilities.</h1><p>Six design directions. One connected learning experience. Open any demo to explore courses, meet your instructor, try membership and visit the admin studio. Switch designs at any time using the controls above.</p></div><div class='design-options'>${designOptions.map(d=>`<article class='design-option option-${d.id}'><div class='design-mini' aria-hidden='true'><div class='mini-nav'><b>rouso<span>education</span></b><span>Courses &nbsp; Meet Rouso &nbsp; Membership</span></div><div class='mini-hero'><div><span class='mini-kicker'>LEARN WITH ROUSO</span>${isOriginal(d.id)?'<h2>A more<br><em>connected</em><br>way to learn.</h2>':'<h2>A deeper<br>understanding.</h2>'}<p>Anatomy. Connections.<br>A new way to learn.</p><span class='mini-cta'>Explore the courses</span></div><div class='mini-art'>${d.id==='studio'?'<img src="./src/assets/rouso-katsaros.jpg" alt="" width="200" height="260">':art('head')}</div></div><div class='mini-bottom'><span>Head & neck</span><span>Visceral anatomy</span><span>Neurovascular</span></div></div><div class='design-option-content'><div class='design-option-title'><span class='design-letter'>${d.letter}</span><div><h2>${d.name}</h2><p>${d.subtitle}</p></div>${d.id===preferences.current()?'<span class="design-current">Selected</span>':''}</div><p>${d.description}</p><p class='design-type'>${d.type}</p><button class='btn primary' data-action='design-select' data-design='${d.id}' data-open-home='true'>Open demo ${d.letter}</button></div></article>`).join('')}</div><section class='design-reading'><h2>What to compare</h2><div><p><strong>Reading comfort</strong><br>A-D use larger text with an optional Larger text setting. E and F retain the original text sizes.</p><p><strong>Visual direction</strong><br>Compare colour, headings and layout. E and F keep the original layout in light and dark appearances.</p><p><strong>The complete journey</strong><br>Every design includes the same course collection, instructor profile, membership, personal library and admin tools.</p></div></section><section class='design-references'><h2>Design references</h2><p>These education and membership sites informed the layout concepts. Their branding, course materials and testimonials are not included in this demo.</p><ul><li><a href='https://www.coursera.org/' target='_blank' rel='noopener noreferrer'>Coursera</a>: course discovery and clear topic navigation.</li><li><a href='https://www.masterclass.com/' target='_blank' rel='noopener noreferrer'>MasterClass</a>: instructor-led storytelling and a dark opening.</li><li><a href='https://www.medbridge.com/' target='_blank' rel='noopener noreferrer'>Medbridge</a>: professional education and expert introductions.</li><li><a href='https://www.onepeloton.com/' target='_blank' rel='noopener noreferrer'>Peloton</a>: prominent actions, course categories and membership journeys.</li></ul></section></div>`;}
export function designHero(id,art,icon){
 if(isOriginal(id))return `<section class="hero hero-${id}"><div><div class="eyebrow">Learn with Rouso</div><h1>A deeper understanding.<br>A more <em>connected</em><br>way to learn.</h1><p class="lead">Explore anatomy and manual therapy through focused lessons and thoughtful resources. Build your knowledge, one connection at a time.</p><div class="actions"><a class="btn primary" href="#/courses">Explore the courses</a><a class="btn outline" href="#/course/neurovascular">${icon('play',16)} Try a free lesson</a></div><div class="hero-note">${icon('book',19)}<span>Focused learning. At your own pace.</span></div></div><div class="hero-art">${art('head',true)}<span class="art-label">THE ANATOMY COLLECTION</span><a class="art-caption" href="#/course/head-neck"><div><span class="caps muted">Featured learning path</span><br><strong>Explore the head & neck</strong><small>Anatomy foundations · 3 sample lessons</small></div><span class="play-circle">${icon('play',18)}</span></a></div></section>`;
 const title=`<h1>A deeper understanding.<br>A more <em>connected</em> way to learn.</h1>`;
 const copy=`<p class="lead">Explore anatomy and manual therapy through focused lessons and thoughtful resources. Build your knowledge, one connection at a time.</p>`;
 const actions=`<div class="actions"><a class="btn primary" href="#/courses">Explore the courses</a><a class="btn outline" href="#/course/neurovascular">${icon('play',18)} Try a free lesson</a></div>`;
 const intro=`<div class="hero-copy"><div class="eyebrow">Learn with Rouso</div>${title}${copy}${actions}<div class="hero-note">${icon('book',20)}<span>Focused learning. At your own pace.</span></div></div>`;
 let visual;
 if(id==='studio')visual=`<div class="hero-art studio-visual"><div class="studio-anatomy">${art('head',true)}</div><div class="studio-portrait"><img src="./src/assets/rouso-katsaros.jpg" alt="Rouso Katsaros, your instructor" width="200" height="260"><div><span class="caps">Meet your instructor</span><h2>Rouso Katsaros</h2><p>Manual therapy practitioner & educator</p><a class="text-link" href="#/instructor">Explore his background</a></div></div></div>`;
 else if(id==='momentum')visual=`<div class="hero-art momentum-visual"><div class="momentum-visual-head"><span class="caps">Your next connection</span><strong>Find your starting point.</strong></div><a class="momentum-feature" href="#/course/head-neck">${art('head')}<div><span class="tag blue-tag">Member course</span><h2>The head & neck.</h2><span>3 sample lessons</span></div><span class="play-circle">${icon('play',20)}</span></a><a class="momentum-row" href="#/course/neurovascular"><span class="momentum-icon">${icon('book',24)}</span><span><strong>Neurovascular foundations</strong><small>Start with open learning</small></span><span class="tag green">Free</span></a><a class="momentum-row" href="#/instructor"><span class="momentum-icon">${icon('spark',24)}</span><span><strong>Learn with Rouso</strong><small>Get to know your instructor</small></span></a></div>`;
 else visual=`<div class="hero-art ${id==='editorial'?'editorial-visual':id==='classic'?'classic-visual':'academy-visual'}">${art('head',true)}<span class="art-label">THE ANATOMY COLLECTION</span><a class="art-caption" href="#/course/head-neck"><div><span class="caps muted">Featured learning path</span><br><strong>Explore the head & neck</strong><small>Anatomy foundations · 3 sample lessons</small></div><span class="play-circle">${icon('play',20)}</span></a></div>`;
 return `<section class="hero hero-${id}">${intro}${visual}</section>`;
}
