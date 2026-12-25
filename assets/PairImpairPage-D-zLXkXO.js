import{r,j as e,L as y}from"./index-DhoIKhcY.js";import{u as V}from"./useGameSession-XKfQ0lTd.js";import{u as W,G as K}from"./GameFeedback-sefvIQTz.js";/* empty css             */import{p as m}from"./pressProps-BkG8KRr1.js";import"./recordPlayedExercise-C97wbwr3.js";import"./playedEventsStore-EPiOUpV7.js";const I=60,A=[{label:"N1 — 0 à 20",id:1},{label:"N2 — 0 à 100",id:2},{label:"N3 — 0 à 999",id:3},{label:"N4 — Multiplications",id:4},{label:"N5 — Nombres négatifs",id:5}],X=[{three:20,two:12},{three:18,two:10},{three:15,two:8},{three:12,two:7},{three:15,two:9}];function d(a,s){return Math.floor(Math.random()*(s-a+1))+a}function D(a){switch(a){case 1:{const s=d(0,20);return{display:String(s),value:s}}case 2:{const s=d(0,100);return{display:String(s),value:s}}case 3:{const s=d(0,999);return{display:String(s),value:s}}case 4:{const s=d(2,12),u=d(2,12),j=s*u;return{display:`${s} × ${u} = ?`,value:j}}case 5:{const s=d(-50,50);return{display:String(s),value:s}}default:{const s=d(0,20);return{display:String(s),value:s}}}}function G(a){return Math.abs(a)%2===0}function C(a,s){const u=X[s-1];return a>=u.three?3:a>=u.two?2:1}function Y(a){return a<60?`${a}s`:`${Math.floor(a/60)}m${a%60}s`}function ie(){const{progress:a,saveSession:s,resetTimer:u,logError:j}=V("pair-impair"),{feedbackRef:z,triggerCorrect:F,triggerWrong:B,triggerCombo:O}=W(),[i,b]=r.useState("setup"),[l,q]=r.useState(1),[p,R]=r.useState(null),[g,v]=r.useState(0),[P,N]=r.useState(0),[x,T]=r.useState(I),[_,w]=r.useState(null),[E,L]=r.useState(null),[k,S]=r.useState(!1),f=r.useRef(null),h=r.useRef(null);r.useEffect(()=>{if(i==="play")return f.current=setInterval(()=>{T(t=>t<=1?(clearInterval(f.current),0):t-1)},1e3),()=>clearInterval(f.current)},[i]),r.useEffect(()=>{i==="play"&&x===0&&(clearTimeout(h.current),b("ending"))},[i,x]),r.useEffect(()=>{i==="ending"&&v(t=>{const c=C(t,l),n=s({score:t,level:l,stars:c});return L(n),b("results"),t})},[i]),r.useEffect(()=>()=>{clearInterval(f.current),clearTimeout(h.current)},[]);function $(){clearInterval(f.current),clearTimeout(h.current),v(0),N(0),T(I),w(null),S(!1),L(null),R(D(l)),u(),b("play")}function M(t){if(k||i!=="play"||!p)return;S(!0);const c=G(p.value)===t;w(c?"ok":"bad"),c?(v(n=>n+1),N(n=>{const o=n+1;return F(),o>=3&&O(o),o})):(N(0),B(),j({label:`Parité de ${p.display}`,correct:G(p.value)?"PAIR":"IMPAIR",given:t?"PAIR":"IMPAIR"})),h.current=setTimeout(()=>{w(null),S(!1),R(D(l))},350)}if(i==="setup")return e.jsxs("div",{className:"an-page",children:[e.jsx(y,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsx("h1",{className:"an-title",children:"🎲 Pair ou Impair"}),e.jsx("p",{className:"an-subtitle",children:"Touche vite la bonne catégorie !"}),e.jsx("div",{className:"jeux-level-grid",children:A.map((t,c)=>{const n=c+1,o=n>a.unlockedLevel,Q=n===l;return e.jsx("button",{className:`jeux-level-btn${Q?" is-selected":""}${o?" is-locked":""}`,...m(U=>{U.preventDefault(),o||q(n)}),disabled:o,children:o?"🔒":`N${n}`},n)})}),e.jsxs("div",{className:"an-info-row",children:[e.jsx("span",{children:"⏱️ 60 secondes"}),e.jsxs("span",{children:["🎯 ",A[l-1].label]})]}),e.jsxs("div",{className:"jeux-setup-stats",children:[e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:a.bestScore}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Meilleur score"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:Y(a.totalTimeSecs)}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Temps total"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:a.sessionsPlayed}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Parties"})]})]}),e.jsx("button",{className:"an-cta",...m(t=>{t.preventDefault(),$()}),children:"▶ Jouer"})]});if(i==="results"){const t=C(g,l),c=t===3?"🎉 Excellent !":t===2?"👍 Bien joué !":"📚 Encore un effort !";return e.jsxs("div",{className:"an-page",children:[e.jsx("h2",{className:"an-result-title",children:c}),e.jsx("div",{className:"jeux-stars",children:"★".repeat(t)+"☆".repeat(3-t)}),e.jsxs("div",{className:"jeux-result-stat",children:[e.jsx("span",{children:"Bonnes réponses"}),e.jsx("span",{children:g})]}),E?.isNewBest&&e.jsx("div",{className:"jeux-new-best",children:"🏆 Nouveau record !"}),E?.newUnlocked&&e.jsxs("div",{className:"jeux-unlocked",children:["🔓 Niveau ",l+1," débloqué !"]}),e.jsxs("div",{className:"an-result-btns",children:[e.jsx("button",{className:"an-cta",...m(n=>{n.preventDefault(),$()}),children:"Rejouer"}),e.jsx("button",{className:"an-cta an-cta--soft",...m(()=>b("setup")),children:"Niveaux"}),e.jsx(y,{to:"/jeux",className:"an-cta an-cta--soft",children:"← Jeux"})]})]})}if(!p||i==="ending")return null;const H=x/I*100,J=x<=10;return e.jsxs("div",{className:"an-page pi-page",children:[e.jsx(K,{ref:z}),e.jsx(y,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsxs("div",{className:"an-hud",children:[e.jsxs("span",{className:"an-score",children:["⭐ ",g]}),P>=3&&e.jsxs("span",{className:"pi-combo",children:["🔥 Combo ×",P]}),e.jsxs("span",{className:"pi-timer-label",children:["⏱️ ",x,"s"]})]}),e.jsx("div",{className:"pi-timer-track",children:e.jsx("div",{className:`pi-timer-fill${J?" pi-timer-fill--urgent":""}`,style:{width:`${H}%`}})}),e.jsx("div",{className:`pi-number${_==="ok"?" pi-number--correct":_==="bad"?" pi-number--wrong":""}`,children:p.display}),e.jsxs("div",{className:"pi-answer-row",children:[e.jsxs("button",{className:"pi-btn pi-btn--pair",...m(t=>{t.preventDefault(),M(!0)}),disabled:k,children:["🟦",e.jsx("br",{}),"PAIR"]}),e.jsxs("button",{className:"pi-btn pi-btn--impair",...m(t=>{t.preventDefault(),M(!1)}),disabled:k,children:["🔴",e.jsx("br",{}),"IMPAIR"]})]}),e.jsx("style",{children:`
        .pi-page { gap: 12px; }
        .pi-combo {
          font-size: .95rem;
          font-weight: 900;
          color: #f97316;
          animation: pi-combo-pop .3s ease;
        }
        @keyframes pi-combo-pop { from { transform: scale(1.4); } to { transform: scale(1); } }
        .pi-timer-label { font-size: .9rem; font-weight: 700; }
        .pi-timer-track {
          width: 100%;
          max-width: 400px;
          height: 10px;
          background: #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
        }
        .pi-timer-fill {
          height: 100%;
          background: #22c55e;
          border-radius: 8px;
          transition: width .9s linear, background .3s;
        }
        .pi-timer-fill--urgent { background: #ef4444; }
        .pi-number {
          font-size: 4rem;
          font-weight: 900;
          text-align: center;
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          padding: 12px 32px;
          background: var(--color-surface, #fff);
          box-shadow: 0 4px 16px rgba(0,0,0,0.10);
          transition: background .15s;
          width: 100%;
          max-width: 380px;
        }
        .pi-number--correct { background: #bbf7d0; }
        .pi-number--wrong   { background: #fecaca; }
        .pi-answer-row {
          display: flex;
          gap: 16px;
          width: 100%;
          max-width: 380px;
          margin-top: 8px;
        }
        .pi-btn {
          flex: 1;
          min-height: 100px;
          border: none;
          border-radius: 20px;
          font-size: 1.4rem;
          font-weight: 900;
          cursor: pointer;
          line-height: 1.3;
          transition: transform .1s, opacity .1s;
          touch-action: manipulation;
        }
        .pi-btn:active:not(:disabled) { transform: scale(.93); }
        .pi-btn:disabled { opacity: .5; }
        .pi-btn--pair   { background: #3b82f6; color: #fff; }
        .pi-btn--impair { background: #ef4444; color: #fff; }
      `})]})}export{ie as default};
