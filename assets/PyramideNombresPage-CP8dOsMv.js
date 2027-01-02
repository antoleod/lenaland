import{r as x,m as e,L as z}from"./index-DZD9HTpo.js";import{u as Q}from"./useGameSession-C5qxhufp.js";import{u as Z,G as V}from"./GameFeedback-CgnsVYJa.js";/* empty css             */import{p as _}from"./pressProps-BkG8KRr1.js";import"./recordPlayedExercise-D2n4vZ9F.js";import"./playedEventsStore-EPiOUpV7.js";const q=8,A=[{label:"N1 — Petits nombres",rows:3,bottomMax:9,hiddenCount:1},{label:"N2 — Jusqu'à 20",rows:3,bottomMax:20,hiddenCount:2},{label:"N3 — Jusqu'à 50",rows:3,bottomMax:50,hiddenCount:2},{label:"N4 — Jusqu'à 100",rows:3,bottomMax:100,hiddenCount:3},{label:"N5 — 4 rangées",rows:4,bottomMax:20,hiddenCount:5}];function N(s,a){return Math.floor(Math.random()*(a-s+1))+s}function $(s){const a=[...s];for(let t=a.length-1;t>0;t--){const o=Math.floor(Math.random()*(t+1));[a[t],a[o]]=[a[o],a[t]]}return a}const ee=[[0,1,3],[1,2,4],[3,4,5]],se=[[0,1,4],[1,2,5],[2,3,6],[4,5,7],[5,6,8],[7,8,9]];function U(s,a,t){for(;;){const o=new Set($([...Array(s).keys()]).slice(0,t)),i=[];for(let c=!0;c;){c=!1;for(const f of $(a)){const n=f.filter(m=>o.has(m));n.length===1&&(o.delete(n[0]),i.push(n[0]),c=!0)}}if(i.length===t)return i}}function te(s,a){const t=N(1,s),o=N(1,s),i=N(1,s),c=t+o,f=o+i,n=c+f,m=[t,o,i,c,f,n],h=U(6,ee,a);return{cells:m,hidden:h,rows:3}}function ne(s,a){const t=N(1,s),o=N(1,s),i=N(1,s),c=N(1,s),f=t+o,n=o+i,m=i+c,h=f+n,k=n+m,b=h+k,w=[t,o,i,c,f,n,m,h,k,b],j=U(10,se,a);return{cells:w,hidden:j,rows:4}}function re(s){return s.rows===4?ne(s.bottomMax,s.hiddenCount):te(s.bottomMax,s.hiddenCount)}function ae(s){const a=$([-3,-2,-1,1,2,3,4,-4,5,-5]),t=new Set;t.add(s);for(const i of a){if(t.size>=4)break;const c=s+i;c>0&&c!==s&&t.add(c)}let o=1;for(;t.size<4;)t.add(s+o*(t.size%2===0?1:-1)),o++;return $([...t])}function oe(s){return s<60?`${s}s`:`${Math.floor(s/60)}m${s%60}s`}function ce({pyramid:s,hiddenIdx:a,filledValues:t,chosenFeedback:o}){const{cells:i,hidden:c,rows:f}=s,n=[];f===3?(n.push([0,1,2]),n.push([3,4]),n.push([5])):(n.push([0,1,2,3]),n.push([4,5,6]),n.push([7,8]),n.push([9]));const m=c[a]??-1;return e.jsx("div",{className:"pyr-pyramid",children:[...n].reverse().map((h,k)=>e.jsx("div",{className:"pyr-row",children:h.map(b=>{const w=c.includes(b),j=b in t,v=b===m,y=v?o:j?t[b].correct?"ok":"bad":null;let g="pyr-cell";w&&!j&&!v&&(g+=" pyr-cell--hidden"),v&&(g+=" pyr-cell--active"),y==="ok"&&(g+=" pyr-cell--correct"),y==="bad"&&(g+=" pyr-cell--shown");const E=j?t[b].value:v||w?"?":i[b];return e.jsx("div",{className:g,children:E},b)})},k))})}function xe(){const{progress:s,saveSession:a,resetTimer:t,logError:o}=Q("pyramide-nombres"),{feedbackRef:i,triggerCorrect:c,triggerWrong:f}=Z(),[n,m]=x.useState("setup"),[h,k]=x.useState(1),[b,w]=x.useState([]),[j,v]=x.useState(0),[y,g]=x.useState(0),[E,F]=x.useState({}),[S,G]=x.useState(0),[P,X]=x.useState(0),[L,T]=x.useState(null),[B,I]=x.useState(null),[D,H]=x.useState(null),R=A[h-1],u=b[j]??null,O=x.useMemo(()=>{if(!u)return[];const r=u.hidden[y];return r===void 0?[]:ae(u.cells[r])},[u,y]);function J(){const r=A[h-1],d=Array.from({length:q},()=>re(r)),l=d.reduce((p,C)=>p+C.hidden.length,0);w(d),v(0),g(0),F({}),G(0),X(l),T(null),H(null),t(),m("play")}function W(r){if(L!==null||!u)return;const d=u.hidden[y];if(d===void 0)return;const l=r===u.cells[d];T(l?"ok":"bad"),I(r),l?(G(p=>p+1),c()):(f(),o({label:`Pyramide — case ${d}`,correct:String(u.cells[d]),given:String(r)})),F(p=>({...p,[d]:{value:u.cells[d],correct:!0}})),setTimeout(()=>{const p=y+1;if(p<u.hidden.length){g(p),T(null);return}const C=j+1;if(C>=q){const M=l?S+1:S,Y=M>=Math.ceil(P*.86)?3:M>=Math.ceil(P*.6)?2:1,K=a({score:M,level:h,stars:Y});H(K),m("results");return}v(C),g(0),F({}),T(null)},l?800:2400)}if(n==="setup")return e.jsxs("div",{className:"an-page",children:[e.jsx(z,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsx("h1",{className:"an-title",children:"🔺 Pyramide Additive"}),e.jsx("p",{className:"an-subtitle",children:"Remplis la pyramide en additionnant les briques !"}),e.jsx("div",{className:"jeux-level-grid",children:A.map((r,d)=>{const l=d+1,p=l>s.unlockedLevel,C=l===h;return e.jsx("button",{className:`jeux-level-btn${C?" is-selected":""}${p?" is-locked":""}`,..._(M=>{M.preventDefault(),p||k(l)}),disabled:p,children:p?"🔒":`N${l}`},l)})}),e.jsxs("div",{className:"an-info-row",children:[e.jsxs("span",{children:["🔺 ",q," pyramides"]}),e.jsxs("span",{children:["❓ ",R.hiddenCount," case",R.hiddenCount>1?"s":""," cachée",R.hiddenCount>1?"s":""]})]}),e.jsxs("div",{className:"jeux-setup-stats",children:[e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:s.bestScore}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Meilleur score"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:oe(s.totalTimeSecs)}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Temps total"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:s.sessionsPlayed}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Parties"})]})]}),e.jsx("button",{className:"an-cta",..._(r=>{r.preventDefault(),J()}),children:"▶ Jouer"})]});if(n==="results"){const r=S>=Math.ceil(P*.86)?3:S>=Math.ceil(P*.6)?2:1,d=r===3?"🎉 Excellent !":r===2?"👍 Bien joué !":"📚 Encore un effort !";return e.jsxs("div",{className:"an-page",children:[e.jsx("h2",{className:"an-result-title",children:d}),e.jsx("div",{className:"jeux-stars",children:"★".repeat(r)+"☆".repeat(3-r)}),e.jsxs("div",{className:"jeux-result-stat",children:[e.jsx("span",{children:"Cases correctes"}),e.jsxs("span",{children:[S," / ",P]})]}),D?.isNewBest&&e.jsx("div",{className:"jeux-new-best",children:"🏆 Nouveau record !"}),D?.newUnlocked&&e.jsxs("div",{className:"jeux-unlocked",children:["🔓 Niveau ",h+1," débloqué !"]}),e.jsxs("div",{className:"an-result-btns",children:[e.jsx("button",{className:"an-cta",..._(l=>{l.preventDefault(),J()}),children:"Rejouer"}),e.jsx("button",{className:"an-cta an-cta--soft",..._(()=>m("setup")),children:"Niveaux"}),e.jsx(z,{to:"/jeux",className:"an-cta an-cta--soft",children:"← Jeux"})]})]})}return u?e.jsxs("div",{className:"an-page",children:[e.jsx(V,{ref:i}),e.jsx(z,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsxs("div",{className:"an-hud",children:[e.jsxs("span",{className:"an-score",children:["⭐ ",S]}),e.jsxs("span",{className:"an-round",children:["Pyramide ",j+1," / ",q]})]}),e.jsxs("p",{className:"pyr-instruction",children:["Chaque brique = somme des deux briques en dessous. Trouve les ",e.jsx("strong",{children:"?"})," !"]}),e.jsx(ce,{pyramid:u,hiddenIdx:y,filledValues:E,chosenFeedback:L}),e.jsx("div",{className:"pyr-choices",children:O.map((r,d)=>e.jsx("button",{className:`pyr-choice${L===null?"":r===u.cells[u.hidden[y]]?" pyr-choice--right":r===B?" pyr-choice--wrong":""}`,..._(l=>{l.preventDefault(),W(r)}),disabled:L!==null,children:r},d))}),e.jsx("style",{children:`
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
        .pyr-cell--shown {
          background: #15803d !important;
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
        .pyr-choice--right, .pyr-choice--wrong { opacity: 1 !important; color: #fff !important; background: #15803d !important; }
        .pyr-choice--wrong { background: #dc2626 !important; }
      `})]}):null}export{xe as default,U as pickHidden};
