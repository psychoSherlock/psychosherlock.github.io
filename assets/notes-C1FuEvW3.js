import{r as l,j as e}from"./react-0SIvK2fh.js";import{w as b,f as s,o as k,aE as v,H as C,j as h}from"./index-i_z3Z5e3.js";import"./motion-haJf1xGE.js";const n=`${C}/Documents/Notes`,E=`# Welcome to Notes

A quick tour of the keyboard shortcuts in SherlockOS:

- Ctrl/Cmd + K: Spotlight search
- F3: Mission Control
- Alt + W: close window
- Alt + M: minimize window
- Alt + Enter: zoom (maximize) window

Notes are saved automatically as markdown files in ~/Documents/Notes.
`,T=`# Ideas

- Write up a new CTF challenge
- Re-read my favourite bug bounty reports
`;function g(){s.exists(n)||(s.mkdir(n),s.writeText(h(n,"Welcome.md"),E),s.writeText(h(n,"Ideas.md"),T))}const S=o=>o.replace(/\.md$/i,""),D=()=>s.exists(n)?s.list(n).filter(o=>o.type==="file"&&o.kind==="markdown").sort((o,i)=>(i.mtime||0)-(o.mtime||0)):[];function R(){b();const[o,i]=l.useState(null),[f,d]=l.useState(""),m=l.useRef(0),c=l.useRef(null);l.useEffect(()=>{g()},[]);const u=l.useCallback(()=>{if(clearTimeout(m.current),c.current){const{path:t,text:r}=c.current;c.current=null,s.exists(t)&&s.writeText(t,r)}},[]);l.useEffect(()=>u,[u]);const x=D(),a=o&&s.exists(o)?o:x[0]?.path||null;l.useEffect(()=>{let t=!0;if(!a){d("");return}return s.readText(a).then(r=>t&&d(r)),()=>{t=!1}},[a]);const N=t=>{u(),i(t)},p=t=>{const r=t.target.value;d(r),c.current={path:a,text:r},clearTimeout(m.current),m.current=setTimeout(u,600)},j=()=>{u();const t=s.createFile(n,"New Note.md",`# New Note

`);i(t)},w=()=>{a&&(c.current=null,clearTimeout(m.current),s.trash(a),i(null))};return e.jsxs("div",{className:"notes-root",children:[e.jsxs("aside",{className:"notes-side",children:[e.jsx("div",{className:"notes-side-top os-toolbar","data-window-drag":!0,children:e.jsx("span",{className:"os-toolbar-title",children:"Notes"})}),e.jsxs("ul",{className:"notes-list os-scroll",children:[x.map(t=>e.jsx("li",{children:e.jsxs("button",{className:"notes-item","aria-pressed":t.path===a,onClick:()=>N(t.path),children:[e.jsx("b",{children:S(t.name)}),e.jsx("small",{children:t.mtime?new Date(t.mtime).toLocaleDateString():""})]})},t.path)),!x.length&&e.jsx("li",{className:"notes-empty",children:"No notes yet."})]})]}),e.jsxs("div",{className:"notes-main",children:[e.jsxs("div",{className:"os-toolbar","data-window-drag":!0,children:[e.jsx("div",{className:"os-toolbar-spacer"}),e.jsx("button",{className:"os-icon-btn",title:"Delete note","aria-label":"Delete note",disabled:!a,onClick:w,children:e.jsx(k,{size:16})}),e.jsx("button",{className:"os-icon-btn",title:"New note","aria-label":"New note",onClick:j,children:e.jsx(v,{size:16})})]}),a?e.jsx("textarea",{className:"notes-editor os-scroll",value:f,onChange:p,spellCheck:!1,"aria-label":"Note text"}):e.jsx("div",{className:"notes-blank",children:"Select or create a note."})]})]})}export{R as default};
