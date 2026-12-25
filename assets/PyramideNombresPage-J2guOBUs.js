import{r as x,j as e,L as E}from"./index-DhoIKhcY.js";import{u as W}from"./useGameSession-XKfQ0lTd.js";import{u as Y,G as K}from"./GameFeedback-sefvIQTz.js";/* empty css             */import{p as _}from"./pressProps-BkG8KRr1.js";import"./recordPlayedExercise-C97wbwr3.js";import"./playedEventsStore-EPiOUpV7.js";const T=8,G=[{label:"N1 — Petits nombres",rows:3,bottomMax:9,hiddenCount:1},{label:"N2 — Jusqu'à 20",rows:3,bottomMax:20,hiddenCount:2},{label:"N3 — Jusqu'à 50",rows:3,bottomMax:50,hiddenCount:3},{label:"N4 — Jusqu'à 100",rows:3,bottomMax:100,hiddenCount:4},{label:"N5 — 4 rangées",rows:4,bottomMax:20,hiddenCount:5}];function k(s,a){return Math.floor(Math.random()*(a-s+1))+s}function q(s){const a=[...s];for(let t=a.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[a[t],a[r]]=[a[r],a[t]]}return a}function Q(s,a){const t=k(1,s),r=k(1,s),u=k(1,s),c=t+r,b=r+u,i=c+b,f=[t,r,u,c,b,i],g=q([3,4,5,0,1,2]).slice(0,Math.min(a,5));return{cells:f,hidden:g,rows:3}}function Z(s,a){const t=k(1,s),r=k(1,s),u=k(1,s),c=k(1,s),b=t+r,i=r+u,f=u+c,p=b+i,g=i+f,m=p+g,w=[t,r,u,c,b,i,f,p,g,m],j=q([9,7,8,4,5,6,0,1,2,3]).slice(0,Math.min(a,8));return{cells:w,hidden:j,rows:4}}function V(s){return s.rows===4?Z(s.bottomMax,s.hiddenCount):Q(s.bottomMax,s.hiddenCount)}function ee(s){const a=q([-3,-2,-1,1,2,3,4,-4,5,-5]),t=new Set;t.add(s);for(const u of a){if(t.size>=4)break;const c=s+u;c>0&&c!==s&&t.add(c)}let r=1;for(;t.size<4;)t.add(s+r*(t.size%2===0?1:-1)),r++;return q([...t])}function se(s){return s<60?`${s}s`:`${Math.floor(s/60)}m${s%60}s`}function te({pyramid:s,hiddenIdx:a,filledValues:t,chosenFeedback:r}){const{cells:u,hidden:c,rows:b}=s,i=[];b===3?(i.push([0,1,2]),i.push([3,4]),i.push([5])):(i.push([0,1,2,3]),i.push([4,5,6]),i.push([7,8]),i.push([9]));const f=c[a]??-1;return e.jsx("div",{className:"pyr-pyramid",children:[...i].reverse().map((p,g)=>e.jsx("div",{className:"pyr-row",children:p.map(m=>{const w=c.includes(m),v=m in t,j=m===f,N=j?r:v?t[m].correct?"ok":"bad":null;let y="pyr-cell";w&&!v&&!j&&(y+=" pyr-cell--hidden"),j&&(y+=" pyr-cell--active"),N==="ok"&&(y+=" pyr-cell--correct"),N==="bad"&&(y+=" pyr-cell--wrong");const F=v?t[m].value:j||w?"?":u[m];return e.jsx("div",{className:y,children:F},m)})},g))})}function de(){const{progress:s,saveSession:a,resetTimer:t,logError:r}=W("pyramide-nombres"),{feedbackRef:u,triggerCorrect:c,triggerWrong:b}=Y(),[i,f]=x.useState("setup"),[p,g]=x.useState(1),[m,w]=x.useState([]),[v,j]=x.useState(0),[N,y]=x.useState(0),[F,R]=x.useState({}),[S,A]=x.useState(0),[P,X]=x.useState(0),[$,L]=x.useState(null),[D,J]=x.useState(null),z=G[p-1],h=m[v]??null,B=x.useMemo(()=>{if(!h)return[];const n=h.hidden[N];return n===void 0?[]:ee(h.cells[n])},[h,N]);function H(){const n=G[p-1],l=Array.from({length:T},()=>V(n)),o=l.reduce((d,C)=>d+C.hidden.length,0);w(l),j(0),y(0),R({}),A(0),X(o),L(null),J(null),t(),f("play")}function I(n){if($!==null||!h)return;const l=h.hidden[N];if(l===void 0)return;const o=n===h.cells[l];L(o?"ok":"bad"),o?(A(d=>d+1),c()):(b(),r({label:`Pyramide — case ${l}`,correct:String(h.cells[l]),given:String(n)})),R(d=>({...d,[l]:{value:n,correct:o}})),setTimeout(()=>{const d=N+1;if(d<h.hidden.length){y(d),L(null);return}const C=v+1;if(C>=T){const M=o?S+1:S,O=M>=Math.ceil(P*.86)?3:M>=Math.ceil(P*.6)?2:1,U=a({score:M,level:p,stars:O});J(U),f("results");return}j(C),y(0),R({}),L(null)},800)}if(i==="setup")return e.jsxs("div",{className:"an-page",children:[e.jsx(E,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsx("h1",{className:"an-title",children:"🔺 Pyramide Additive"}),e.jsx("p",{className:"an-subtitle",children:"Remplis la pyramide en additionnant les briques !"}),e.jsx("div",{className:"jeux-level-grid",children:G.map((n,l)=>{const o=l+1,d=o>s.unlockedLevel,C=o===p;return e.jsx("button",{className:`jeux-level-btn${C?" is-selected":""}${d?" is-locked":""}`,..._(M=>{M.preventDefault(),d||g(o)}),disabled:d,children:d?"🔒":`N${o}`},o)})}),e.jsxs("div",{className:"an-info-row",children:[e.jsxs("span",{children:["🔺 ",T," pyramides"]}),e.jsxs("span",{children:["❓ ",z.hiddenCount," case",z.hiddenCount>1?"s":""," cachée",z.hiddenCount>1?"s":""]})]}),e.jsxs("div",{className:"jeux-setup-stats",children:[e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:s.bestScore}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Meilleur score"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:se(s.totalTimeSecs)}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Temps total"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:s.sessionsPlayed}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Parties"})]})]}),e.jsx("button",{className:"an-cta",..._(n=>{n.preventDefault(),H()}),children:"▶ Jouer"})]});if(i==="results"){const n=S>=Math.ceil(P*.86)?3:S>=Math.ceil(P*.6)?2:1,l=n===3?"🎉 Parfait !":n===2?"👍 Bien joué !":"📚 Encore un effort !";return e.jsxs("div",{className:"an-page",children:[e.jsx("h2",{className:"an-result-title",children:l}),e.jsx("div",{className:"jeux-stars",children:"★".repeat(n)+"☆".repeat(3-n)}),e.jsxs("div",{className:"jeux-result-stat",children:[e.jsx("span",{children:"Cases correctes"}),e.jsxs("span",{children:[S," / ",P]})]}),D?.isNewBest&&e.jsx("div",{className:"jeux-new-best",children:"🏆 Nouveau record !"}),D?.newUnlocked&&e.jsxs("div",{className:"jeux-unlocked",children:["🔓 Niveau ",p+1," débloqué !"]}),e.jsxs("div",{className:"an-result-btns",children:[e.jsx("button",{className:"an-cta",..._(o=>{o.preventDefault(),H()}),children:"Rejouer"}),e.jsx("button",{className:"an-cta an-cta--soft",..._(()=>f("setup")),children:"Niveaux"}),e.jsx(E,{to:"/jeux",className:"an-cta an-cta--soft",children:"← Jeux"})]})]})}return h?e.jsxs("div",{className:"an-page",children:[e.jsx(K,{ref:u}),e.jsx(E,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsxs("div",{className:"an-hud",children:[e.jsxs("span",{className:"an-score",children:["⭐ ",S]}),e.jsxs("span",{className:"an-round",children:["Pyramide ",v+1," / ",T]})]}),e.jsxs("p",{className:"pyr-instruction",children:["Chaque brique = somme des deux briques en dessous. Trouve les ",e.jsx("strong",{children:"?"})," !"]}),e.jsx(te,{pyramid:h,hiddenIdx:N,filledValues:F,chosenFeedback:$}),e.jsx("div",{className:"pyr-choices",children:B.map((n,l)=>e.jsx("button",{className:"pyr-choice",..._(o=>{o.preventDefault(),I(n)}),disabled:$!==null,children:n},l))}),e.jsx("style",{children:`
        .pyr-instruction {
          font-size: .9rem;
          text-align: center;
          
          margin: 4px 0 12px;
        }
        .pyr-pyramid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          margin: 8px 0 20px;
        }
        .pyr-row {
          display: flex;
          gap: 6px;
          justify-content: center;
        }
        .pyr-cell {
          width: 58px;
          height: 58px;
          border-radius: 10px;
          background: #4f46e5;
          color: #fff;
          font-size: 1.15rem;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 8px rgba(0,0,0,.18);
          transition: background .2s, transform .15s;
        }
        .pyr-cell--hidden {
          background: #d1d5db;
          color: #4b5563;
        }
        .pyr-cell--active {
          background: #f59e0b;
          color: #fff;
          transform: scale(1.12);
          box-shadow: 0 4px 14px rgba(245,158,11,.5);
          animation: pyr-pulse .6s ease infinite alternate;
        }
        @keyframes pyr-pulse {
          from { box-shadow: 0 4px 14px rgba(245,158,11,.5); }
          to   { box-shadow: 0 4px 20px rgba(245,158,11,.9); }
        }
        .pyr-cell--correct {
          background: #22c55e !important;
          transform: scale(1.08);
        }
        .pyr-cell--wrong {
          background: #ef4444 !important;
          animation: pyr-shake .3s ease;
        }
        @keyframes pyr-shake {
          0%,100% { transform: translateX(0); }
          25%      { transform: translateX(-5px); }
          75%      { transform: translateX(5px); }
        }
        .pyr-choices {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          width: 100%;
          max-width: 320px;
          margin-inline: auto;
        }
        .pyr-choice {
          min-height: 64px;
          border: none;
          border-radius: 14px;
          background: var(--color-surface, #fff);
          box-shadow: 0 3px 10px rgba(0,0,0,.12);
          font-size: 1.4rem;
          font-weight: 900;
          cursor: pointer;
          transition: transform .1s, background .15s;
          touch-action: manipulation;
        }
        .pyr-choice:active:not(:disabled) {
          transform: scale(.93);
          background: #ede9fe;
        }
        .pyr-choice:disabled { opacity: .5; }
      `})]}):null}export{de as default};
