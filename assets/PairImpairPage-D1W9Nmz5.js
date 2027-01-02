import{r as n,m as e,L as R}from"./index-DZD9HTpo.js";import{u as K}from"./useGameSession-C5qxhufp.js";import{u as X,G as Y}from"./GameFeedback-CgnsVYJa.js";/* empty css             */import{p as b}from"./pressProps-BkG8KRr1.js";import"./recordPlayedExercise-D2n4vZ9F.js";import"./playedEventsStore-EPiOUpV7.js";const P=60,T=[{label:"N1 — 0 à 20",id:1},{label:"N2 — 0 à 100",id:2},{label:"N3 — 0 à 999",id:3},{label:"N4 — Multiplications",id:4},{label:"N5 — Nombres négatifs",id:5}],Z=[{three:20,two:12},{three:18,two:10},{three:15,two:8},{three:12,two:7},{three:15,two:9}];function m(t,s){return Math.floor(Math.random()*(s-t+1))+t}function q(t){switch(t){case 1:{const s=m(0,20);return{display:String(s),value:s}}case 2:{const s=m(0,100);return{display:String(s),value:s}}case 3:{const s=m(0,999);return{display:String(s),value:s}}case 4:{const s=m(2,12),i=m(2,12),f=s*i;return{display:`${s} × ${i} = ?`,value:f}}case 5:{const s=m(-50,50);return{display:String(s),value:s}}default:{const s=m(0,20);return{display:String(s),value:s}}}}function ee(t,s){for(;;){const i=q(t);if(i.display!==s?.display)return i}}function _(t){return Math.abs(t)%2===0}function F(t,s,i){if(!t)return 0;const f=t/i,v=Z[s-1];return t>=v.three&&f>=.9?3:t>=v.two&&f>=.7?2:1}function se(t){return t<60?`${t}s`:`${Math.floor(t/60)}m${t%60}s`}function oe(){const{progress:t,saveSession:s,resetTimer:i,logError:f}=K("pair-impair",{maxLevel:T.length}),{feedbackRef:v,triggerCorrect:B,triggerWrong:O,triggerCombo:Q}=X(),[o,w]=n.useState("setup"),[l,H]=n.useState(1),[u,L]=n.useState(null),[p,$]=n.useState(0),[x,E]=n.useState(0),[A,k]=n.useState(0),[h,M]=n.useState(P),[j,y]=n.useState(null),[D,G]=n.useState(null),[S,I]=n.useState(!1),g=n.useRef(null),N=n.useRef(null);n.useEffect(()=>{if(o==="play")return g.current=setInterval(()=>{M(a=>a<=1?(clearInterval(g.current),0):a-1)},1e3),()=>clearInterval(g.current)},[o]),n.useEffect(()=>{if(o!=="play"||h>0||j==="bad")return;clearTimeout(N.current);const a=F(p,l,x),c=x?p/x:0;G(s({score:p,level:l,stars:a,totalAnswered:x,accuracy:c})),w("results")},[o,h,j,p,l,x,s]),n.useEffect(()=>()=>{clearInterval(g.current),clearTimeout(N.current)},[]);function z(){clearInterval(g.current),clearTimeout(N.current),$(0),E(0),k(0),M(P),y(null),I(!1),G(null),L(q(l)),i(),w("play")}function C(a){if(S||h===0||o!=="play"||!u)return;I(!0),E(r=>r+1);const c=_(u.value)===a;y(c?"ok":"bad"),c?($(r=>r+1),k(r=>{const d=r+1;return B(),d>=3&&Q(d),d})):(k(0),O(),f({label:`Parité de ${u.display}`,correct:_(u.value)?"PAIR":"IMPAIR",given:a?"PAIR":"IMPAIR"})),N.current=setTimeout(()=>{y(null),I(!1),L(r=>ee(l,r))},c?450:2200)}if(o==="setup")return e.jsxs("div",{className:"an-page",children:[e.jsx(R,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsx("h1",{className:"an-title",children:"🎲 Pair ou Impair"}),e.jsx("p",{className:"an-subtitle",children:"Touche vite la bonne catégorie !"}),e.jsx("div",{className:"jeux-level-grid",children:T.map((a,c)=>{const r=c+1,d=r>t.unlockedLevel,V=r===l;return e.jsx("button",{className:`jeux-level-btn${V?" is-selected":""}${d?" is-locked":""}`,...b(W=>{W.preventDefault(),d||H(r)}),disabled:d,children:d?"🔒":`N${r}`},r)})}),e.jsxs("div",{className:"an-info-row",children:[e.jsx("span",{children:"⏱️ 60 secondes"}),e.jsxs("span",{children:["🎯 ",T[l-1].label]})]}),e.jsxs("div",{className:"jeux-setup-stats",children:[e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:t.bestScore}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Meilleur score"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:se(t.totalTimeSecs)}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Temps total"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:t.sessionsPlayed}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Parties"})]})]}),e.jsx("button",{className:"an-cta",...b(a=>{a.preventDefault(),z()}),children:"▶ Jouer"})]});if(o==="results"){const a=F(p,l,x),c=a===3?"🎉 Excellent !":a===2?"👍 Bien joué !":"📚 Encore un effort !";return e.jsxs("div",{className:"an-page",children:[e.jsx("h2",{className:"an-result-title",children:c}),e.jsx("div",{className:"jeux-stars",children:"★".repeat(a)+"☆".repeat(3-a)}),e.jsxs("div",{className:"jeux-result-stat",children:[e.jsx("span",{children:"Bonnes réponses"}),e.jsx("span",{children:p})]}),D?.isNewBest&&e.jsx("div",{className:"jeux-new-best",children:"🏆 Nouveau record !"}),D?.newUnlocked&&e.jsxs("div",{className:"jeux-unlocked",children:["🔓 Niveau ",l+1," débloqué !"]}),e.jsxs("div",{className:"an-result-btns",children:[e.jsx("button",{className:"an-cta",...b(r=>{r.preventDefault(),z()}),children:"Rejouer"}),e.jsx("button",{className:"an-cta an-cta--soft",...b(()=>w("setup")),children:"Niveaux"}),e.jsx(R,{to:"/jeux",className:"an-cta an-cta--soft",children:"← Jeux"})]})]})}if(!u||o==="ending")return null;const J=h/P*100,U=h<=10;return e.jsxs("div",{className:"an-page pi-page",children:[e.jsx(Y,{ref:v}),e.jsx(R,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsxs("div",{className:"an-hud",children:[e.jsxs("span",{className:"an-score",children:["⭐ ",p]}),A>=3&&e.jsxs("span",{className:"pi-combo",children:["🔥 Combo ×",A]}),e.jsxs("span",{className:"pi-timer-label",children:["⏱️ ",h,"s"]})]}),e.jsx("div",{className:"pi-timer-track",children:e.jsx("div",{className:`pi-timer-fill${U?" pi-timer-fill--urgent":""}`,style:{width:`${J}%`}})}),e.jsxs("div",{className:`pi-number${j==="ok"?" pi-number--correct":j==="bad"?" pi-number--wrong":""}`,children:[u.display,j==="bad"&&e.jsx("small",{className:"pi-why",children:`Le dernier chiffre est ${Math.abs(u.value)%10} : c’est ${_(u.value)?"pair":"impair"}.`})]}),e.jsxs("div",{className:"pi-answer-row",children:[e.jsxs("button",{className:"pi-btn pi-btn--pair",...b(a=>{a.preventDefault(),C(!0)}),disabled:S,children:["🟦",e.jsx("br",{}),"PAIR"]}),e.jsxs("button",{className:"pi-btn pi-btn--impair",...b(a=>{a.preventDefault(),C(!1)}),disabled:S,children:["🔴",e.jsx("br",{}),"IMPAIR"]})]}),e.jsx("style",{children:`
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
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          padding: 12px 32px;
          background: var(--color-surface, #fff);
          box-shadow: 0 4px 16px rgba(0,0,0,0.10);
          width: 100%;
          max-width: 620px;
        }
        .pi-why { font-size: 1.05rem; font-weight: 800; text-align: center; line-height: 1.3; }
        .pi-number--correct { background: #bbf7d0; }
        .pi-number--wrong   { background: #fecaca; }
        .pi-answer-row {
          display: flex;
          gap: 16px;
          width: 100%;
          max-width: 620px;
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
      `})]})}export{oe as default};
