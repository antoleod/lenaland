import{r as d,m as e,L as g}from"./index-DZD9HTpo.js";import{u as P}from"./useGameSession-C5qxhufp.js";import{u as U,G as D}from"./GameFeedback-CgnsVYJa.js";/* empty css             */import{p as f}from"./pressProps-BkG8KRr1.js";import"./recordPlayedExercise-D2n4vZ9F.js";import"./playedEventsStore-EPiOUpV7.js";const G=[{text:"La Belgique est en Europe.",answer:!0,level:1},{text:"Le chat est un oiseau.",answer:!1,level:1},{text:"2 + 2 = 4",answer:!0,level:1},{text:"Paris est la capitale de l'Espagne.",answer:!1,level:1},{text:"Le soleil se lève à l'est.",answer:!0,level:1},{text:"Il y a 7 jours dans une semaine.",answer:!0,level:1},{text:"Les dauphins sont des poissons.",answer:!1,level:1},{text:"La Lune tourne autour de la Terre.",answer:!0,level:1},{text:"3 × 5 = 20",answer:!1,level:1},{text:"Un triangle a 4 côtés.",answer:!1,level:1},{text:"Les plantes fabriquent leur nourriture grâce au soleil.",answer:!0,level:2},{text:"L'eau bout à 80°C au niveau de la mer.",answer:!1,level:2},{text:"Les baleines sont des mammifères.",answer:!0,level:2},{text:"La Terre a deux satellites naturels.",answer:!1,level:2},{text:"Les abeilles produisent du miel.",answer:!0,level:2},{text:"Les champignons sont des plantes.",answer:!1,level:2},{text:"La lumière voyage plus vite que le son.",answer:!0,level:2},{text:"Le cœur d'un humain bat environ 1000 fois par minute.",answer:!1,level:2},{text:"L'oxygène représente 21% de l'air.",answer:!0,level:2},{text:"Les dinosaures ont vécu avec les premiers humains.",answer:!1,level:2},{text:"Charlemagne était un roi franc.",answer:!0,level:3},{text:"La Seine traverse la ville de Paris.",answer:!0,level:3},{text:"La Révolution française a eu lieu en 1789.",answer:!0,level:3},{text:"Le Mont Everest est en Europe.",answer:!1,level:3},{text:"L'Afrique est le plus grand continent.",answer:!1,level:3},{text:"Jules César était un général romain.",answer:!0,level:3},{text:"La première Guerre mondiale a commencé en 1914.",answer:!0,level:3},{text:"Le Sahara est un désert froid.",answer:!1,level:3},{text:"L'ADN contient l'information génétique.",answer:!0,level:4},{text:"La photosynthèse produit de l'oxygène.",answer:!0,level:4},{text:"Les atomes sont constitués de protons, neutrons et électrons.",answer:!0,level:4},{text:"Le son va plus vite dans l'air que dans l'eau.",answer:!1,level:4},{text:"Le pH de l'eau pure est de 7.",answer:!0,level:4},{text:"Le zéro est un nombre pair.",answer:!0,level:5},{text:"Un carré est un cas particulier de rectangle.",answer:!0,level:5},{text:"Un kilo de plomb est plus lourd qu'un kilo de plumes.",answer:!1,level:5},{text:"Pi vaut exactement 3,14.",answer:!1,level:5},{text:"L'Antarctique est le continent le plus froid.",answer:!0,level:5}],N=[{label:"N1 — Faits simples",level:1,questions:10},{label:"N2 — Sciences & nature",level:2,questions:10},{label:"N3 — Histoire & géo",level:3,questions:8},{label:"N4 — Sciences avancées",level:4,questions:5},{label:"N5 — Questions pièges",level:5,questions:5}];function V(a){const i=[...a];for(let c=i.length-1;c>0;c--){const p=Math.floor(Math.random()*(c+1));[i[c],i[p]]=[i[p],i[c]]}return i}function C(a){return a<60?`${a}s`:`${Math.floor(a/60)}m${a%60}s`}function W(){const{progress:a,saveSession:i,resetTimer:c,logError:p}=P("vrai-faux"),{feedbackRef:A,triggerCorrect:F,triggerWrong:R}=U(),[L,m]=d.useState("setup"),[v,M]=d.useState(1),[T,$]=d.useState([]),[h,q]=d.useState(0),[x,S]=d.useState(0),[o,b]=d.useState(null),[k,y]=d.useState(null),u=N[v-1],l=T[h]??null;function E(){const s=N[v-1],r=G.filter(n=>n.level===s.level),t=V(r).slice(0,s.questions);$(t),q(0),S(0),b(null),y(null),c(),m("play")}function _(s){if(o!==null||!l)return;const r=s===l.answer;b(r?"correct":"wrong"),r?(S(t=>t+1),F()):(R(),p({label:l.text,correct:l.answer?"VRAI":"FAUX",given:s?"VRAI":"FAUX"})),setTimeout(()=>{const t=h+1;if(t>=u.questions){const n=r?x+1:x,j=n>=Math.ceil(u.questions*.86)?3:n>=Math.ceil(u.questions*.6)?2:1,w=i({score:n,level:v,stars:j});y(w),m("results");return}q(t),b(null)},1100)}if(L==="setup")return e.jsxs("div",{className:"an-page",children:[e.jsx(g,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsx("h1",{className:"an-title",children:"✅ Vrai ou Faux ?"}),e.jsx("p",{className:"an-subtitle",children:"Lis la phrase — est-ce vrai ou faux ?"}),e.jsx("div",{className:"jeux-level-grid",children:N.map((s,r)=>{const t=r+1,n=t>a.unlockedLevel,j=t===v;return e.jsx("button",{className:`jeux-level-btn${j?" is-selected":""}${n?" is-locked":""}`,...f(w=>{w.preventDefault(),n||M(t)}),disabled:n,children:n?"🔒":`N${t}`},t)})}),e.jsx("div",{className:"an-info-row",children:e.jsxs("span",{children:["📝 ",u.questions," questions"]})}),e.jsxs("div",{className:"jeux-setup-stats",children:[e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:a.bestScore}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Meilleur score"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:C(a.totalTimeSecs)}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Temps total"})]}),e.jsxs("div",{className:"jeux-setup-stat",children:[e.jsx("span",{className:"jeux-setup-stat__val",children:a.sessionsPlayed}),e.jsx("span",{className:"jeux-setup-stat__lbl",children:"Parties"})]})]}),e.jsx("button",{className:"an-cta",...f(s=>{s.preventDefault(),E()}),children:"▶ Jouer"})]});if(L==="results"){const s=x>=Math.ceil(u.questions*.86)?3:x>=Math.ceil(u.questions*.6)?2:1,r=s===3?"🎉 Excellent !":s===2?"👍 Bien joué !":"📚 Encore un effort !";return e.jsxs("div",{className:"an-page",children:[e.jsx("h2",{className:"an-result-title",children:r}),e.jsx("div",{className:"jeux-stars",children:"★".repeat(s)+"☆".repeat(3-s)}),e.jsxs("div",{className:"jeux-result-stat",children:[e.jsx("span",{children:"Score"}),e.jsxs("span",{children:[x," / ",u.questions]})]}),k?.isNewBest&&e.jsx("div",{className:"jeux-new-best",children:"🏆 Nouveau record !"}),k?.newUnlocked&&e.jsxs("div",{className:"jeux-unlocked",children:["🔓 Niveau ",v+1," débloqué !"]}),e.jsxs("div",{className:"an-result-btns",children:[e.jsx("button",{className:"an-cta",...f(t=>{t.preventDefault(),E()}),children:"Rejouer"}),e.jsx("button",{className:"an-cta an-cta--soft",...f(()=>m("setup")),children:"Niveaux"}),e.jsx(g,{to:"/jeux",className:"an-cta an-cta--soft",children:"← Jeux"})]})]})}if(!l)return null;const I=o==="correct"?" an-flash-ok":o==="wrong"?" an-flash-bad":"";return e.jsxs("div",{className:`an-page${I}`,children:[e.jsx(D,{ref:A}),e.jsx(g,{to:"/jeux",className:"exam-back-btn",children:"←"}),e.jsxs("div",{className:"an-hud",children:[e.jsxs("span",{className:"an-score",children:["⭐ ",x]}),e.jsxs("span",{className:"an-round",children:[h+1," / ",u.questions]})]}),e.jsxs("div",{className:"vf-card",children:[e.jsx("p",{className:"vf-statement",children:l.text}),o==="wrong"&&e.jsxs("p",{className:"vf-correct-reveal",children:["Bonne réponse : ",l.answer?"✅ VRAI":"❌ FAUX"]})]}),e.jsxs("div",{className:"vf-btns",children:[e.jsx("button",{className:`vf-btn vf-btn--true${o!==null?l.answer?" vf-btn--answer":" vf-btn--disabled":""}`,...f(s=>{s.preventDefault(),_(!0)}),disabled:o!==null,children:"✅ VRAI"}),e.jsx("button",{className:`vf-btn vf-btn--false${o!==null?l.answer?" vf-btn--disabled":" vf-btn--answer":""}`,...f(s=>{s.preventDefault(),_(!1)}),disabled:o!==null,children:"❌ FAUX"})]}),e.jsx("style",{children:`
        .vf-card {
          background: var(--color-surface, #fff);
          border-radius: 16px;
          padding: 28px 20px;
          margin: 16px 0 24px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.10);
          min-height: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }
        .vf-statement {
          font-size: 1.25rem;
          font-weight: 700;
          text-align: center;
          line-height: 1.4;
          margin: 0;
        }
        .vf-correct-reveal {
          font-size: 1rem;
          font-weight: 600;
          color: #15803d;
          margin: 0;
          animation: vf-reveal-in .2s ease;
        }
        @keyframes vf-reveal-in { from { opacity:0; transform:translateY(6px);} to {opacity:1;transform:none;} }
        .vf-btns {
          display: flex;
          gap: 16px;
          width: 100%;
          margin: 0 auto;
        }
        .vf-btn {
          flex: 1;
          min-height: 70px;
          border: none;
          border-radius: 16px;
          font-size: 1.3rem;
          font-weight: 900;
          cursor: pointer;
          transition: transform .1s, opacity .1s;
          touch-action: manipulation;
        }
        .vf-btn:active { transform: scale(.95); }
        .vf-btn--true  { background: #15803d; color: #fff; }
        .vf-btn--false { background: #dc2626; color: #fff; }
        .vf-btn--answer { outline: 5px solid #fbbf24; outline-offset: 3px; pointer-events: none; }
        .vf-btn--disabled { opacity: .55; pointer-events: none; }
      `})]})}export{W as default};
