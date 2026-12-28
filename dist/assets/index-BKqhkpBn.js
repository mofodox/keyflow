var A=Object.defineProperty;var H=(t,e,s)=>e in t?A(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var c=(t,e,s)=>H(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function s(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(o){if(o.ep)return;o.ep=!0;const n=s(o);fetch(o.href,n)}})();const R=["the","be","to","of","and","a","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","people","into","year","your","good","some","could","them","see","other","than","then","now","look","only","come","its","over","think","also","back","after","use","two","how","our","work","first","well","way","even","new","want","because","any","these","give","day","most","us","great","between","need","large","often","hand","high","place","hold","turn","follow","act","why","ask","change","went","light","kind","off","house","picture","try","again","animal","point","world","near","build","self","earth","father","head","stand","own","page","should","country","found","answer","school","grow","study","still","learn","plant","cover","food","sun","four","thought","let","keep","eye","never","last","door","city","tree","cross","since","hard","start","might","story","saw","far","sea","draw","left","late","run","while","press","close","night","real","life","few","north","open","seem","together","next","white","children","begin","got","walk","example","ease","paper","always","music","those","both","mark","book","letter","until","mile","river","car","feet","care","second","group","carry","took","rain","eat","room","friend","began","idea","fish","mountain","stop","once","base","hear","horse","cut","sure","watch","color","face","wood","main","enough","plain","ready","above","ever","red","list","though","feel","talk","bird","soon","body","family","direct","pose","leave","song","measure","state","product","black","short","class","wind","question","happen","complete","ship","area","half","rock","order","fire","south","problem","piece","told","knew","pass","farm","top","whole","space","heard","best","hour","better","true","during","hundred","remember","step","early","west","ground","interest","reach","fast","sing","listen","table","travel","less","morning","simple","several","vowel","toward","pattern","slow","center","love","person","money","serve","appear","road","map","science","rule","govern","pull","cold","notice","voice","fall","power","town","fine","certain","fly","unit","lead","cry","dark","machine","note","wait","plan","figure","star","box","field","rest","correct","able","pound","done","beauty","drive","stood","contain","front","teach","week","final","gave","green","quick","develop","sleep","warm","free","minute","strong","special","mind","behind","clear","tail","produce","fact","street","inch","lot","nothing","course","stay","wheel","full","force","blue","object","decide","surface","deep","moon","island","foot","system","busy","test","record","boat","common","gold","possible","plane","age","dry","wonder","laugh"],_=["const","let","function","return","async","await","interface","type","export","import","default","class","extends","implements","readonly","private","public","static","promise","resolve","reject","boolean","string","number","undefined","null","symbol","bigint","object","array","record","partial","required","omit","pick","typeof","keyof","infer","never","unknown","module","bundle","compiler","runtime","closure","callback","event","listener","element","document","window","query","selector","render","state","effect","component","props","context","reducer","dispatch","action","payload","middleware","router","endpoint","request","response","headers","status","socket","stream","buffer","schema","index","cursor","cache","worker","thread","memory","syntax","parser","token","binary","deploy","docker","commit","branch","merge","rebase","origin","remote","config","plugin","script","package"],M=["Simplicity is prerequisite for reliability and clarity in every system we build.","Programs must be written for people to read and only incidentally for machines to execute.","First solve the problem, then write the code that expresses the solution cleanly.","Good design is as little design as possible, leaving only what truly serves the user.","Fast feedback loops turn difficult engineering problems into steady, joyful progress.","Clean code always looks like it was written by someone who genuinely cares about craft.","Make it work, make it right, and then make it fast without sacrificing readability.","The best performance improvement is the transition from the nonworking state to the working state.","Every great developer you know got there by solving problems they were unqualified to solve until they actually did it.","Measuring programming progress by lines of code is like measuring aircraft building progress by weight."];function k(t){return t[Math.floor(Math.random()*t.length)]}function E(t,e){if(t==="quotes"){const n=[];let i="";for(;n.length<e;){let l=k(M);l===i&&M.length>1&&(l=k(M)),i=l,n.push(...l.split(" "))}return n.slice(0,e)}const s=t==="code"?_:R,r=[];let o="";for(let n=0;n<e;n++){let i=k(s);i===o&&(i=k(s)),r.push(i),o=i}return r}const F="keyflow:best-wpm";function D(){try{const t=localStorage.getItem(F),e=t?Number.parseInt(t,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Y(t){try{localStorage.setItem(F,String(t))}catch{}}class G{constructor(e={}){c(this,"config");c(this,"status","idle");c(this,"words",[]);c(this,"typedWords",[]);c(this,"currentWordIndex",0);c(this,"startTimeMs",null);c(this,"endTimeMs",null);c(this,"timerId",null);c(this,"totalKeystrokes",0);c(this,"correctKeystrokes",0);c(this,"samples",[]);c(this,"bestWpm",D());c(this,"isNewBest",!1);c(this,"listeners",new Set);this.config={mode:e.mode??"time",duration:e.duration??30,wordCount:e.wordCount??25,category:e.category??"english"},this.reset()}subscribe(e){return this.listeners.add(e),e(this.getSnapshot()),()=>this.listeners.delete(e)}updateConfig(e){this.config={...this.config,...e},this.reset()}reset(){this.stopTimer(),this.status="idle";const e=this.config.mode==="words"?this.config.wordCount:120;this.words=E(this.config.category,e),this.typedWords=this.words.map(()=>""),this.currentWordIndex=0,this.startTimeMs=null,this.endTimeMs=null,this.totalKeystrokes=0,this.correctKeystrokes=0,this.samples=[],this.isNewBest=!1,this.emit()}handleKey(e){if(this.status!=="finished"){if(e==="Backspace"){this.handleBackspace(),this.emit();return}if(e===" "){this.handleSpace(),this.emit();return}if(e.length===1){this.startIfIdle();const s=this.words[this.currentWordIndex],r=this.typedWords[this.currentWordIndex];if(r.length>=s.length+10)return;const o=r.length;if(this.totalKeystrokes+=1,o<s.length&&e===s[o]&&(this.correctKeystrokes+=1),this.typedWords[this.currentWordIndex]=r+e,this.config.mode==="words"&&this.currentWordIndex===this.words.length-1&&this.typedWords[this.currentWordIndex]===s){this.finish();return}this.emit()}}}handleSpace(){if(this.status==="idle")return;const e=this.typedWords[this.currentWordIndex];if(e.length!==0){if(this.totalKeystrokes+=1,e===this.words[this.currentWordIndex]&&(this.correctKeystrokes+=1),this.currentWordIndex>=this.words.length-1){this.finish();return}if(this.currentWordIndex+=1,this.config.mode==="time"&&this.words.length-this.currentWordIndex<40){const s=E(this.config.category,60);this.words.push(...s),this.typedWords.push(...s.map(()=>""))}}}handleBackspace(){if(this.status==="idle")return;const e=this.typedWords[this.currentWordIndex];if(e.length>0){this.typedWords[this.currentWordIndex]=e.slice(0,-1);return}if(this.currentWordIndex>0){const s=this.currentWordIndex-1;this.typedWords[s]!==this.words[s]&&(this.currentWordIndex=s)}}startIfIdle(){this.status==="idle"&&(this.status="running",this.startTimeMs=performance.now(),this.timerId=window.setInterval(()=>{if(this.status!=="running"||this.startTimeMs===null)return;const e=(performance.now()-this.startTimeMs)/1e3,s=Math.floor(e);if(s>0&&(this.samples.length===0||this.samples[this.samples.length-1].second<s)){const r=this.computeStats(e);this.samples.push({second:s,wpm:r.wpm,rawWpm:r.rawWpm})}if(this.config.mode==="time"&&e>=this.config.duration){this.finish();return}this.emit()},100))}finish(){if(this.status==="finished")return;this.stopTimer(),this.status="finished",this.endTimeMs=performance.now();const e=this.getElapsedSeconds(),s=this.computeStats(e),r=this.samples.length>0?this.samples[this.samples.length-1].second:0,o=Math.max(1,Math.round(e));o>r&&this.samples.push({second:o,wpm:s.wpm,rawWpm:s.rawWpm}),s.wpm>this.bestWpm&&(this.bestWpm=s.wpm,this.isNewBest=!0,Y(this.bestWpm)),this.emit()}stopTimer(){this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null)}getElapsedSeconds(){if(this.startTimeMs===null)return 0;const e=this.endTimeMs??performance.now(),s=Math.max(0,(e-this.startTimeMs)/1e3);return this.config.mode==="time"?Math.min(s,this.config.duration):s}computeStats(e){let s=0,r=0,o=0,n=0;const i=this.status==="finished"?this.currentWordIndex:this.currentWordIndex;for(let a=0;a<=i&&a<this.words.length;a++){const u=this.words[a],f=this.typedWords[a],v=a<this.currentWordIndex;v&&f===u&&(s+=1);const B=Math.max(u.length,f.length);for(let g=0;g<B;g++)g<f.length&&g<u.length?f[g]===u[g]?s+=1:r+=1:g>=u.length?o+=1:v&&(n+=1)}const l=e/60,w=l>.01?Math.round(s/5/l):0,b=l>.01?Math.round(this.totalKeystrokes/5/l):0,m=this.totalKeystrokes>0?Math.round(this.correctKeystrokes/this.totalKeystrokes*100):100,d=this.config.mode==="time"?Math.max(0,Math.ceil(this.config.duration-e)):0;return{wpm:w,rawWpm:b,accuracy:m,correctChars:s,incorrectChars:r,extraChars:o,missedChars:n,elapsedSeconds:e,remainingSeconds:d,completedWords:this.currentWordIndex,totalWords:this.config.mode==="words"?this.config.wordCount:this.words.length,bestWpm:this.bestWpm,isNewBest:this.isNewBest,samples:[...this.samples]}}getSnapshot(){return{status:this.status,config:{...this.config},words:this.words,typedWords:this.typedWords,currentWordIndex:this.currentWordIndex,stats:this.computeStats(this.getElapsedSeconds())}}emit(){const e=this.getSnapshot();for(const s of this.listeners)s(e)}}const V=[15,30,60,120],Q=[10,25,50,100],X=[{id:"english",label:"English"},{id:"code",label:"Code"},{id:"quotes",label:"Quotes"}],K=document.querySelector("#app");if(!K)throw new Error("Missing #app root element");const p=new G({mode:"time",duration:30,wordCount:25,category:"english"});let y=!0,$="idle";function L(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function z(t){if(t.length<2)return`
      <div class="flex h-36 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/40 text-sm text-slate-500">
        Type for at least 2 seconds to view your speed curve
      </div>
    `;const e=640,s=144,r=20,o=18,n=Math.max(20,...t.map(d=>Math.max(d.wpm,d.rawWpm))),i=d=>r+d/Math.max(1,t.length-1)*(e-r*2),l=d=>s-o-d/n*(s-o*2),w=t.map((d,a)=>`${i(a).toFixed(1)},${l(d.wpm).toFixed(1)}`).join(" "),b=t.map((d,a)=>`${i(a).toFixed(1)},${l(d.rawWpm).toFixed(1)}`).join(" "),m=[`M ${i(0).toFixed(1)} ${(s-o).toFixed(1)}`,...t.map((d,a)=>`L ${i(a).toFixed(1)} ${l(d.wpm).toFixed(1)}`),`L ${i(t.length-1).toFixed(1)} ${(s-o).toFixed(1)}`,"Z"].join(" ");return`
    <div class="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
      <div class="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>WPM over time</span>
        <div class="flex items-center gap-4">
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-amber-400"></span> Net WPM
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-slate-500"></span> Raw WPM
          </span>
        </div>
      </div>
      <svg viewBox="0 0 ${e} ${s}" class="h-36 w-full overflow-visible" role="img" aria-label="WPM over time chart">
        <defs>
          <linearGradient id="wpmFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        <line x1="${r}" y1="${s-o}" x2="${e-r}" y2="${s-o}" stroke="#1e293b" stroke-width="1" />
        <line x1="${r}" y1="${o}" x2="${e-r}" y2="${o}" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1" />
        <path d="${m}" fill="url(#wpmFill)" />
        <polyline fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" points="${b}" />
        <polyline fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${w}" />
      </svg>
    </div>
  `}function U(t){const{words:e,typedWords:s,currentWordIndex:r}=t;return e.map((o,n)=>{const i=s[n]??"",l=n===r,b=n<r&&i!==o,m=[];for(let a=0;a<o.length;a++){const u=o[a];let f="text-slate-500";a<i.length&&(f=i[a]===u?"text-slate-100":"text-rose-400");const v=l&&a===i.length;m.push(`<span class="relative ${f}">${v?'<span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span>':""}${L(u)}</span>`)}if(i.length>o.length){const a=i.slice(o.length);for(let u=0;u<a.length;u++)m.push(`<span class="text-rose-500/80 underline decoration-rose-500/60">${L(a[u])}</span>`)}return l&&i.length>=o.length&&m.push('<span class="relative inline-block w-0"><span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span></span>'),`<span class="${["inline-flex whitespace-pre rounded px-0.5 transition-colors",b?"underline decoration-rose-500/70 decoration-wavy underline-offset-4":""].join(" ")}" data-word-index="${n}">${m.join("")}</span>`}).join(" ")}function Z(){K.innerHTML=`
    <div class="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-8">
      <!-- Header -->
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-semibold tracking-tight text-slate-100">KeyFlow</h1>
            <p class="text-xs text-slate-400">Typing Speed Test</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs">
            <span class="text-slate-400">Best</span>
            <span id="best-wpm" class="font-mono font-semibold text-amber-400">0</span>
            <span class="text-slate-500">WPM</span>
          </div>
        </div>
      </header>

      <!-- Config Toolbar -->
      <section aria-label="Test configuration" class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2 text-xs">
        <div class="flex flex-wrap items-center gap-1" id="category-controls"></div>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="mode-controls"></div>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="value-controls"></div>
      </section>

      <!-- Main Stage -->
      <main class="my-auto py-10">
        <!-- Active Typing View -->
        <div id="typing-view" class="space-y-6">
          <!-- Live Metrics -->
          <div class="flex items-end justify-between">
            <div>
              <div id="primary-counter" class="font-mono text-3xl font-semibold text-amber-400">30</div>
              <div id="primary-counter-label" class="text-xs uppercase tracking-wider text-slate-500">seconds</div>
            </div>
            <div class="flex items-center gap-6 text-right">
              <div>
                <div id="live-wpm" class="font-mono text-2xl font-semibold text-slate-200">0</div>
                <div class="text-xs uppercase tracking-wider text-slate-500">wpm</div>
              </div>
              <div>
                <div id="live-acc" class="font-mono text-2xl font-semibold text-slate-200">100%</div>
                <div class="text-xs uppercase tracking-wider text-slate-500">accuracy</div>
              </div>
            </div>
          </div>

          <!-- Typing Box -->
          <div
            id="typing-area"
            class="relative cursor-text rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 transition focus-within:border-amber-400/40 sm:p-8"
          >
            <input
              id="hidden-input"
              type="text"
              autocomplete="off"
              autocapitalize="off"
              autocorrect="off"
              spellcheck="false"
              aria-label="Typing input"
              class="sr-only"
            />

            <div class="word-viewport relative h-[8.5rem] overflow-hidden">
              <div
                id="words-container"
                class="flex flex-wrap gap-x-3 gap-y-2 font-mono text-xl leading-relaxed transition-transform duration-150 sm:text-2xl"
              ></div>
            </div>

            <div
              id="blur-overlay"
              class="pointer-events-none absolute inset-0 hidden items-center justify-center rounded-2xl bg-slate-950/70 backdrop-blur-xs"
            >
              <span class="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 shadow-lg">
                Click here or press any key to focus
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center justify-center gap-4 pt-2">
            <button
              id="restart-btn"
              type="button"
              class="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              Restart
            </button>
          </div>
        </div>

        <!-- Results View -->
        <div id="results-view" class="hidden space-y-6"></div>
      </main>

      <!-- Footer -->
      <footer class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
        <div class="flex items-center gap-3">
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Esc</kbd> restart</span>
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Backspace</kbd> correct</span>
        </div>
        <span>Built with Vite, TypeScript &amp; Tailwind CSS</span>
      </footer>
    </div>
  `}Z();const J=document.querySelector("#best-wpm"),N=document.querySelector("#category-controls"),O=document.querySelector("#mode-controls"),C=document.querySelector("#value-controls"),q=document.querySelector("#typing-view"),S=document.querySelector("#results-view"),j=document.querySelector("#primary-counter"),P=document.querySelector("#primary-counter-label"),ee=document.querySelector("#live-wpm"),te=document.querySelector("#live-acc"),se=document.querySelector("#typing-area"),I=document.querySelector("#hidden-input"),T=document.querySelector("#words-container"),x=document.querySelector("#blur-overlay"),re=document.querySelector("#restart-btn");function h(){I.focus({preventScroll:!0})}function W(t){return t?"rounded-lg bg-amber-400/15 px-3 py-1.5 font-medium text-amber-300 ring-1 ring-amber-400/30 transition":"rounded-lg px-3 py-1.5 font-medium text-slate-400 transition hover:bg-slate-800/70 hover:text-slate-200"}function oe(t){const{config:e}=t;N.innerHTML=X.map(r=>`<button type="button" data-category="${r.id}" class="${W(e.category===r.id)}">${r.label}</button>`).join("");const s=[{id:"time",label:"Time"},{id:"words",label:"Words"}];O.innerHTML=s.map(r=>`<button type="button" data-mode="${r.id}" class="${W(e.mode===r.id)}">${r.label}</button>`).join(""),e.mode==="time"?C.innerHTML=V.map(r=>`<button type="button" data-duration="${r}" class="${W(e.duration===r)}">${r}s</button>`).join(""):C.innerHTML=Q.map(r=>`<button type="button" data-word-count="${r}" class="${W(e.wordCount===r)}">${r}</button>`).join("")}function ne(t){const e=T.querySelector(`[data-word-index="${t}"]`);if(!e)return;const s=e.offsetHeight+8,r=e.offsetTop,o=Math.max(0,r-s);T.style.transform=`translateY(-${o}px)`}function ie(t){const{stats:e,config:s}=t;S.innerHTML=`
    <div class="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 sm:p-8 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wider text-slate-400">
            Test Complete &middot; ${s.category} &middot; ${s.mode==="time"?`${s.duration}s`:`${s.wordCount} words`}
          </p>
          <h2 class="mt-1 text-2xl font-semibold text-slate-100">Your Typing Summary</h2>
        </div>
        ${e.isNewBest?'<span class="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">New Personal Best!</span>':""}
      </div>

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">WPM</div>
          <div class="mt-1 font-mono text-4xl font-bold text-amber-400">${e.wpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Accuracy</div>
          <div class="mt-1 font-mono text-4xl font-bold text-emerald-400">${e.accuracy}%</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Raw WPM</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${e.rawWpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Time</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${e.elapsedSeconds.toFixed(1)}s</div>
        </div>
      </div>

      ${z(e.samples)}

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <div class="flex flex-wrap items-center gap-4 font-mono">
          <span>Correct: <strong class="text-slate-200">${e.correctChars}</strong></span>
          <span>Incorrect: <strong class="text-rose-400">${e.incorrectChars}</strong></span>
          <span>Extra: <strong class="text-rose-400">${e.extraChars}</strong></span>
          <span>Missed: <strong class="text-slate-300">${e.missedChars}</strong></span>
        </div>

        <button
          id="next-test-btn"
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          Next Test
        </button>
      </div>
    </div>
  `;const r=S.querySelector("#next-test-btn");r==null||r.addEventListener("click",()=>{p.reset(),h()})}function ae(t){if(J.textContent=String(t.stats.bestWpm),oe(t),t.status==="finished"){q.classList.add("hidden"),S.classList.remove("hidden"),$!=="finished"&&ie(t),$=t.status;return}q.classList.remove("hidden"),S.classList.add("hidden"),t.config.mode==="time"?(j.textContent=String(t.status==="idle"?t.config.duration:t.stats.remainingSeconds),P.textContent="seconds"):(j.textContent=`${t.stats.completedWords} / ${t.config.wordCount}`,P.textContent="words"),ee.textContent=String(t.stats.wpm),te.textContent=`${t.stats.accuracy}%`,T.innerHTML=U(t),ne(t.currentWordIndex),x.classList.toggle("hidden",y),x.classList.toggle("flex",!y),$=t.status}N.addEventListener("click",t=>{const e=t.target.closest("[data-category]");e!=null&&e.dataset.category&&(p.updateConfig({category:e.dataset.category}),h())});O.addEventListener("click",t=>{const e=t.target.closest("[data-mode]");e!=null&&e.dataset.mode&&(p.updateConfig({mode:e.dataset.mode}),h())});C.addEventListener("click",t=>{const e=t.target.closest("[data-duration]");if(e!=null&&e.dataset.duration){p.updateConfig({duration:Number(e.dataset.duration)}),h();return}const s=t.target.closest("[data-word-count]");s!=null&&s.dataset.wordCount&&(p.updateConfig({wordCount:Number(s.dataset.wordCount)}),h())});se.addEventListener("click",()=>{h()});re.addEventListener("click",()=>{p.reset(),h()});I.addEventListener("focus",()=>{y=!0,x.classList.add("hidden"),x.classList.remove("flex")});I.addEventListener("blur",()=>{y=!1,p.getSnapshot().status!=="finished"&&(x.classList.remove("hidden"),x.classList.add("flex"))});window.addEventListener("keydown",t=>{if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"){t.preventDefault(),p.reset(),h();return}if(p.getSnapshot().status==="finished"){t.key==="Enter"&&(t.preventDefault(),p.reset(),h());return}(t.key===" "||t.key==="Backspace"||t.key.length===1)&&(y||h(),t.key===" "&&t.preventDefault(),p.handleKey(t.key))});p.subscribe(ae);h();
