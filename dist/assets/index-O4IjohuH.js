var R=Object.defineProperty;var V=(e,t,s)=>t in e?R(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var c=(e,t,s)=>V(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();const _=["the","be","to","of","and","a","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","people","into","year","your","good","some","could","them","see","other","than","then","now","look","only","come","its","over","think","also","back","after","use","two","how","our","work","first","well","way","even","new","want","because","any","these","give","day","most","us","great","between","need","large","often","hand","high","place","hold","turn","follow","act","why","ask","change","went","light","kind","off","house","picture","try","again","animal","point","world","near","build","self","earth","father","head","stand","own","page","should","country","found","answer","school","grow","study","still","learn","plant","cover","food","sun","four","thought","let","keep","eye","never","last","door","city","tree","cross","since","hard","start","might","story","saw","far","sea","draw","left","late","run","while","press","close","night","real","life","few","north","open","seem","together","next","white","children","begin","got","walk","example","ease","paper","always","music","those","both","mark","book","letter","until","mile","river","car","feet","care","second","group","carry","took","rain","eat","room","friend","began","idea","fish","mountain","stop","once","base","hear","horse","cut","sure","watch","color","face","wood","main","enough","plain","ready","above","ever","red","list","though","feel","talk","bird","soon","body","family","direct","pose","leave","song","measure","state","product","black","short","class","wind","question","happen","complete","ship","area","half","rock","order","fire","south","problem","piece","told","knew","pass","farm","top","whole","space","heard","best","hour","better","true","during","hundred","remember","step","early","west","ground","interest","reach","fast","sing","listen","table","travel","less","morning","simple","several","vowel","toward","pattern","slow","center","love","person","money","serve","appear","road","map","science","rule","govern","pull","cold","notice","voice","fall","power","town","fine","certain","fly","unit","lead","cry","dark","machine","note","wait","plan","figure","star","box","field","rest","correct","able","pound","done","beauty","drive","stood","contain","front","teach","week","final","gave","green","quick","develop","sleep","warm","free","minute","strong","special","mind","behind","clear","tail","produce","fact","street","inch","lot","nothing","course","stay","wheel","full","force","blue","object","decide","surface","deep","moon","island","foot","system","busy","test","record","boat","common","gold","possible","plane","age","dry","wonder","laugh"],D=["const","let","function","return","async","await","interface","type","export","import","default","class","extends","implements","readonly","private","public","static","promise","resolve","reject","boolean","string","number","undefined","null","symbol","bigint","object","array","record","partial","required","omit","pick","typeof","keyof","infer","never","unknown","module","bundle","compiler","runtime","closure","callback","event","listener","element","document","window","query","selector","render","state","effect","component","props","context","reducer","dispatch","action","payload","middleware","router","endpoint","request","response","headers","status","socket","stream","buffer","schema","index","cursor","cache","worker","thread","memory","syntax","parser","token","binary","deploy","docker","commit","branch","merge","rebase","origin","remote","config","plugin","script","package"],I=["Simplicity is prerequisite for reliability and clarity in every system we build.","Programs must be written for people to read and only incidentally for machines to execute.","First solve the problem, then write the code that expresses the solution cleanly.","Good design is as little design as possible, leaving only what truly serves the user.","Fast feedback loops turn difficult engineering problems into steady, joyful progress.","Clean code always looks like it was written by someone who genuinely cares about craft.","Make it work, make it right, and then make it fast without sacrificing readability.","The best performance improvement is the transition from the nonworking state to the working state.","Every great developer you know got there by solving problems they were unqualified to solve until they actually did it.","Measuring programming progress by lines of code is like measuring aircraft building progress by weight."];function S(e){return e[Math.floor(Math.random()*e.length)]}function q(e,t){if(e==="quotes"){const n=[];let i="";for(;n.length<t;){let u=S(I);u===i&&I.length>1&&(u=S(I)),i=u,n.push(...u.split(" "))}return n.slice(0,t)}const s=e==="code"?D:_,o=[];let r="";for(let n=0;n<t;n++){let i=S(s);i===r&&(i=S(s)),o.push(i),r=i}return o}function Y(e){const{config:t,words:s,typedWords:o,currentWordIndex:r,elapsedSeconds:n,totalKeystrokes:i,correctKeystrokes:u,bestWpm:k,isNewBest:y,samples:m}=e;let l=0,d=0,p=0,w=0;for(let b=0;b<=r&&b<s.length;b++){const v=s[b],W=o[b],E=b<r;E&&W===v&&(l+=1);const H=Math.max(v.length,W.length);for(let g=0;g<H;g++)g<W.length&&g<v.length?W[g]===v[g]?l+=1:d+=1:g>=v.length?p+=1:E&&(w+=1)}const x=n/60,K=x>.01?Math.round(l/5/x):0,N=x>.01?Math.round(i/5/x):0,F=i>0?Math.round(u/i*100):100,A=t.mode==="time"?Math.max(0,Math.ceil(t.duration-n)):0;return{wpm:K,rawWpm:N,accuracy:F,correctChars:l,incorrectChars:d,extraChars:p,missedChars:w,elapsedSeconds:n,remainingSeconds:A,completedWords:r,totalWords:t.mode==="words"?t.wordCount:s.length,bestWpm:k,isNewBest:y,samples:[...m]}}const P="keyflow:best-wpm";function G(){try{const e=localStorage.getItem(P),t=e?Number.parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}function Q(e){try{localStorage.setItem(P,String(e))}catch{}}class X{constructor(t={}){c(this,"config");c(this,"status","idle");c(this,"words",[]);c(this,"typedWords",[]);c(this,"currentWordIndex",0);c(this,"startTimeMs",null);c(this,"endTimeMs",null);c(this,"timerId",null);c(this,"totalKeystrokes",0);c(this,"correctKeystrokes",0);c(this,"samples",[]);c(this,"bestWpm",G());c(this,"isNewBest",!1);c(this,"listeners",new Set);this.config={mode:t.mode??"time",duration:t.duration??30,wordCount:t.wordCount??25,category:t.category??"english"},this.reset()}subscribe(t){return this.listeners.add(t),t(this.getSnapshot()),()=>this.listeners.delete(t)}updateConfig(t){this.config={...this.config,...t},this.reset()}reset(){this.stopTimer(),this.status="idle";const t=this.config.mode==="words"?this.config.wordCount:120;this.words=q(this.config.category,t),this.typedWords=this.words.map(()=>""),this.currentWordIndex=0,this.startTimeMs=null,this.endTimeMs=null,this.totalKeystrokes=0,this.correctKeystrokes=0,this.samples=[],this.isNewBest=!1,this.emit()}handleKey(t){if(this.status!=="finished"){if(t==="Backspace"){this.handleBackspace(),this.emit();return}if(t===" "){this.handleSpace(),this.emit();return}t.length===1&&this.handleCharacter(t)}}getSnapshot(){return{status:this.status,config:{...this.config},words:this.words,typedWords:this.typedWords,currentWordIndex:this.currentWordIndex,stats:this.getStats(this.getElapsedSeconds())}}handleCharacter(t){this.startIfIdle();const s=this.words[this.currentWordIndex],o=this.typedWords[this.currentWordIndex];if(o.length>=s.length+10)return;const r=o.length;if(this.totalKeystrokes+=1,r<s.length&&t===s[r]&&(this.correctKeystrokes+=1),this.typedWords[this.currentWordIndex]=o+t,this.config.mode==="words"&&this.currentWordIndex===this.words.length-1&&this.typedWords[this.currentWordIndex]===s){this.finish();return}this.emit()}handleSpace(){if(this.status==="idle")return;const t=this.typedWords[this.currentWordIndex];if(t.length!==0){if(this.totalKeystrokes+=1,t===this.words[this.currentWordIndex]&&(this.correctKeystrokes+=1),this.currentWordIndex>=this.words.length-1){this.finish();return}if(this.currentWordIndex+=1,this.config.mode==="time"&&this.words.length-this.currentWordIndex<40){const s=q(this.config.category,60);this.words.push(...s),this.typedWords.push(...s.map(()=>""))}}}handleBackspace(){if(this.status==="idle")return;const t=this.typedWords[this.currentWordIndex];if(t.length>0){this.typedWords[this.currentWordIndex]=t.slice(0,-1);return}if(this.currentWordIndex>0){const s=this.currentWordIndex-1;this.typedWords[s]!==this.words[s]&&(this.currentWordIndex=s)}}startIfIdle(){this.status==="idle"&&(this.status="running",this.startTimeMs=performance.now(),this.timerId=window.setInterval(()=>{if(this.status!=="running"||this.startTimeMs===null)return;const t=(performance.now()-this.startTimeMs)/1e3,s=Math.floor(t);if(s>0&&(this.samples.length===0||this.samples[this.samples.length-1].second<s)){const o=this.getStats(t);this.samples.push({second:s,wpm:o.wpm,rawWpm:o.rawWpm})}if(this.config.mode==="time"&&t>=this.config.duration){this.finish();return}this.emit()},100))}finish(){if(this.status==="finished")return;this.stopTimer(),this.status="finished",this.endTimeMs=performance.now();const t=this.getElapsedSeconds(),s=this.getStats(t),o=this.samples.length>0?this.samples[this.samples.length-1].second:0,r=Math.max(1,Math.round(t));r>o&&this.samples.push({second:r,wpm:s.wpm,rawWpm:s.rawWpm}),s.wpm>this.bestWpm&&(this.bestWpm=s.wpm,this.isNewBest=!0,Q(this.bestWpm)),this.emit()}stopTimer(){this.timerId!==null&&(window.clearInterval(this.timerId),this.timerId=null)}getElapsedSeconds(){if(this.startTimeMs===null)return 0;const t=this.endTimeMs??performance.now(),s=Math.max(0,(t-this.startTimeMs)/1e3);return this.config.mode==="time"?Math.min(s,this.config.duration):s}getStats(t){return Y({config:this.config,words:this.words,typedWords:this.typedWords,currentWordIndex:this.currentWordIndex,elapsedSeconds:t,totalKeystrokes:this.totalKeystrokes,correctKeystrokes:this.correctKeystrokes,bestWpm:this.bestWpm,isNewBest:this.isNewBest,samples:this.samples})}emit(){const t=this.getSnapshot();for(const s of this.listeners)s(t)}}function j(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function C(e){return e?"rounded-lg bg-amber-400/15 px-3 py-1.5 font-medium text-amber-300 ring-1 ring-amber-400/30 transition":"rounded-lg px-3 py-1.5 font-medium text-slate-400 transition hover:bg-slate-800/70 hover:text-slate-200"}const z=[15,30,60,120],U=[10,25,50,100],Z=[{id:"english",label:"English"},{id:"code",label:"Code"},{id:"quotes",label:"Quotes"}],J=[{id:"time",label:"Time"},{id:"words",label:"Words"}];function ee(e,t){e.categoryControls.innerHTML=Z.map(s=>`<button type="button" data-category="${s.id}" class="${C(t.category===s.id)}">${s.label}</button>`).join(""),e.modeControls.innerHTML=J.map(s=>`<button type="button" data-mode="${s.id}" class="${C(t.mode===s.id)}">${s.label}</button>`).join(""),t.mode==="time"?e.valueControls.innerHTML=z.map(s=>`<button type="button" data-duration="${s}" class="${C(t.duration===s)}">${s}s</button>`).join(""):e.valueControls.innerHTML=U.map(s=>`<button type="button" data-word-count="${s}" class="${C(t.wordCount===s)}">${s}</button>`).join("")}function te(e){if(e.length<2)return`
      <div class="flex h-36 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/40 text-sm text-slate-500">
        Type for at least 2 seconds to view your speed curve
      </div>
    `;const t=640,s=144,o=20,r=18,n=Math.max(20,...e.map(l=>Math.max(l.wpm,l.rawWpm))),i=l=>o+l/Math.max(1,e.length-1)*(t-o*2),u=l=>s-r-l/n*(s-r*2),k=e.map((l,d)=>`${i(d).toFixed(1)},${u(l.wpm).toFixed(1)}`).join(" "),y=e.map((l,d)=>`${i(d).toFixed(1)},${u(l.rawWpm).toFixed(1)}`).join(" "),m=[`M ${i(0).toFixed(1)} ${(s-r).toFixed(1)}`,...e.map((l,d)=>`L ${i(d).toFixed(1)} ${u(l.wpm).toFixed(1)}`),`L ${i(e.length-1).toFixed(1)} ${(s-r).toFixed(1)}`,"Z"].join(" ");return`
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
      <svg viewBox="0 0 ${t} ${s}" class="h-36 w-full overflow-visible" role="img" aria-label="WPM over time chart">
        <defs>
          <linearGradient id="wpmFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        <line x1="${o}" y1="${s-r}" x2="${t-o}" y2="${s-r}" stroke="#1e293b" stroke-width="1" />
        <line x1="${o}" y1="${r}" x2="${t-o}" y2="${r}" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1" />
        <path d="${m}" fill="url(#wpmFill)" />
        <polyline fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" points="${y}" />
        <polyline fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${k}" />
      </svg>
    </div>
  `}function se(e,t,s){var n;const{stats:o,config:r}=t;e.innerHTML=`
    <div class="space-y-6 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wider text-slate-400">
            Test Complete &middot; ${r.category} &middot; ${r.mode==="time"?`${r.duration}s`:`${r.wordCount} words`}
          </p>
          <h2 class="mt-1 text-2xl font-semibold text-slate-100">Your Typing Summary</h2>
        </div>
        ${o.isNewBest?'<span class="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">New Personal Best!</span>':""}
      </div>

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">WPM</div>
          <div class="mt-1 font-mono text-4xl font-bold text-amber-400">${o.wpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Accuracy</div>
          <div class="mt-1 font-mono text-4xl font-bold text-emerald-400">${o.accuracy}%</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Raw WPM</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${o.rawWpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Time</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${o.elapsedSeconds.toFixed(1)}s</div>
        </div>
      </div>

      ${te(o.samples)}

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <div class="flex flex-wrap items-center gap-4 font-mono">
          <span>Correct: <strong class="text-slate-200">${o.correctChars}</strong></span>
          <span>Incorrect: <strong class="text-rose-400">${o.incorrectChars}</strong></span>
          <span>Extra: <strong class="text-rose-400">${o.extraChars}</strong></span>
          <span>Missed: <strong class="text-slate-300">${o.missedChars}</strong></span>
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
  `,(n=e.querySelector("#next-test-btn"))==null||n.addEventListener("click",s)}function re(e){return e.innerHTML=`
    <div class="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-8">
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

      <section aria-label="Test configuration" class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2 text-xs">
        <div class="flex flex-wrap items-center gap-1" id="category-controls"></div>
        <div class="hidden h-4 w-px bg-slate-800 sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="mode-controls"></div>
        <div class="hidden h-4 w-px bg-slate-800 sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="value-controls"></div>
      </section>

      <main class="my-auto py-10">
        <div id="typing-view" class="space-y-6">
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

        <div id="results-view" class="hidden space-y-6"></div>
      </main>

      <footer class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
        <div class="flex items-center gap-3">
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Esc</kbd> restart</span>
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Backspace</kbd> correct</span>
        </div>
        <span>Built with Vite, TypeScript &amp; Tailwind CSS</span>
      </footer>
    </div>
  `,{bestWpm:e.querySelector("#best-wpm"),categoryControls:e.querySelector("#category-controls"),modeControls:e.querySelector("#mode-controls"),valueControls:e.querySelector("#value-controls"),typingView:e.querySelector("#typing-view"),resultsView:e.querySelector("#results-view"),primaryCounter:e.querySelector("#primary-counter"),primaryCounterLabel:e.querySelector("#primary-counter-label"),liveWpm:e.querySelector("#live-wpm"),liveAcc:e.querySelector("#live-acc"),typingArea:e.querySelector("#typing-area"),hiddenInput:e.querySelector("#hidden-input"),wordsContainer:e.querySelector("#words-container"),blurOverlay:e.querySelector("#blur-overlay"),restartBtn:e.querySelector("#restart-btn")}}const O='<span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span>';function oe(e){const{words:t,typedWords:s,currentWordIndex:o}=e;return t.map((r,n)=>{const i=s[n]??"",u=n===o,y=n<o&&i!==r,m=[];for(let d=0;d<r.length;d++){const p=r[d];let w="text-slate-500";d<i.length&&(w=i[d]===p?"text-slate-100":"text-rose-400");const x=u&&d===i.length;m.push(`<span class="relative ${w}">${x?O:""}${j(p)}</span>`)}if(i.length>r.length){const d=i.slice(r.length);for(let p=0;p<d.length;p++)m.push(`<span class="text-rose-500/80 underline decoration-rose-500/60">${j(d[p])}</span>`)}return u&&i.length>=r.length&&m.push(`<span class="relative inline-block w-0">${O}</span>`),`<span class="${["inline-flex whitespace-pre rounded px-0.5 transition-colors",y?"underline decoration-rose-500/70 decoration-wavy underline-offset-4":""].join(" ")}" data-word-index="${n}">${m.join("")}</span>`}).join(" ")}function ne(e,t){const s=e.querySelector(`[data-word-index="${t}"]`);if(!s)return;const o=s.offsetHeight+8,r=Math.max(0,s.offsetTop-o);e.style.transform=`translateY(-${r}px)`}const B=document.querySelector("#app");if(!B)throw new Error("Missing #app root element");const a=re(B),h=new X({mode:"time",duration:30,wordCount:25,category:"english"});let $=!0,T="idle";function f(){a.hiddenInput.focus({preventScroll:!0})}function M(){h.reset(),f()}function L(e){a.blurOverlay.classList.toggle("hidden",!e),a.blurOverlay.classList.toggle("flex",e)}function ie(e){if(a.bestWpm.textContent=String(e.stats.bestWpm),ee(a,e.config),e.status==="finished"){a.typingView.classList.add("hidden"),a.resultsView.classList.remove("hidden"),T!=="finished"&&se(a.resultsView,e,M),T=e.status;return}a.typingView.classList.remove("hidden"),a.resultsView.classList.add("hidden"),e.config.mode==="time"?(a.primaryCounter.textContent=String(e.status==="idle"?e.config.duration:e.stats.remainingSeconds),a.primaryCounterLabel.textContent="seconds"):(a.primaryCounter.textContent=`${e.stats.completedWords} / ${e.config.wordCount}`,a.primaryCounterLabel.textContent="words"),a.liveWpm.textContent=String(e.stats.wpm),a.liveAcc.textContent=`${e.stats.accuracy}%`,a.wordsContainer.innerHTML=oe(e),ne(a.wordsContainer,e.currentWordIndex),L(!$),T=e.status}a.categoryControls.addEventListener("click",e=>{const t=e.target.closest("[data-category]");t!=null&&t.dataset.category&&(h.updateConfig({category:t.dataset.category}),f())});a.modeControls.addEventListener("click",e=>{const t=e.target.closest("[data-mode]");t!=null&&t.dataset.mode&&(h.updateConfig({mode:t.dataset.mode}),f())});a.valueControls.addEventListener("click",e=>{const t=e.target.closest("[data-duration]");if(t!=null&&t.dataset.duration){h.updateConfig({duration:Number(t.dataset.duration)}),f();return}const s=e.target.closest("[data-word-count]");s!=null&&s.dataset.wordCount&&(h.updateConfig({wordCount:Number(s.dataset.wordCount)}),f())});a.typingArea.addEventListener("click",f);a.restartBtn.addEventListener("click",M);a.hiddenInput.addEventListener("focus",()=>{$=!0,L(!1)});a.hiddenInput.addEventListener("blur",()=>{$=!1,h.getSnapshot().status!=="finished"&&L(!0)});window.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.key==="Escape"){e.preventDefault(),M();return}if(h.getSnapshot().status==="finished"){e.key==="Enter"&&(e.preventDefault(),M());return}(e.key===" "||e.key==="Backspace"||e.key.length===1)&&($||f(),e.key===" "&&e.preventDefault(),h.handleKey(e.key))}});h.subscribe(ie);f();
