import {readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

export function parseHistory(source) {
  const lines=source.replace(/\r\n/g,"\n").split("\n").map(x=>x.trim()).filter(Boolean);
  const locales=["ko","en","ja"];
  const textLine=(s)=>{if(!s||/^[#-]/.test(s)||/[<>`\u0000-\u001f]/.test(s)||/\[[^\]]*\]\(/.test(s))throw Error("Unsupported prose: use plain-text headings and paragraphs");return s};
  const numbers=(text)=>[...new Set(text.match(/(?<![A-Za-z0-9])\d+(?:[.-]\d+)*/g)||[])].sort().join("|");
  if(lines.shift()!=="# Integrated development history")throw Error("Invalid history title");
  const sections=[];const seen=new Set();let i=0;
  while(i<lines.length){
    const id=/^## (S\d{2})$/.exec(lines[i++])?.[1];
    if(!id||seen.has(id))throw Error("Invalid or duplicate section");
    seen.add(id);
    const evidence=[];
    while(lines[i]?.startsWith("- [Evidence](")){
      const url=/^- \[Evidence\]\((https:\/\/github\.com\/hslcrb\/frontend-lecture_hslcrb\/(?:commit\/[a-f0-9]{40}|blob\/[a-f0-9]{40}\/[A-Za-z0-9_./-]+))\)$/.exec(lines[i++])?.[1];
      if(!url||url.includes("/../")||url.includes("/./")||url.endsWith("/..")||url.endsWith("/.")||evidence.includes(url))throw Error("Invalid or duplicate immutable evidence URL");
      evidence.push(url);
    }
    if(!evidence.length)throw Error("Missing evidence for "+id);
    const translations={};
    for(const lang of locales){
      if(lines[i++]!==`### ${lang}`)throw Error("Expected "+lang+" in "+id);
      const title=lines[i++]?.match(/^#### (.+)$/)?.[1];
      const paragraphs=[];
      while(i<lines.length&&!lines[i].startsWith("## ")) {
        if(lines[i].startsWith("### "))break;
        paragraphs.push(textLine(lines[i++]));
      }
      if(!paragraphs.length)throw Error("Missing prose for "+lang+" in "+id);
      translations[lang]={title:textLine(title),paragraphs};
    }
    const numeric=locales.map(lang=>numbers([translations[lang].title,...translations[lang].paragraphs].join(" ")));
    if(new Set(numeric).size!==1)throw Error("Numeric parity mismatch in "+id);
    sections.push({id,evidence,translations});
  }
  if(!sections.length)throw Error("Empty history");
  return sections;
}

export function renderHistory(sections) {
  return `// Generated from modern/docs/INTEGRATED_HISTORY.md. Do not edit.\nimport {useEffect,useState} from 'react'\nimport '../history.css'\nconst sections=${JSON.stringify(sections,null,2)} as const\nconst ui={ko:{title:'Frontend Lab 개발기',language:'언어',home:'강의 홈',sources:'원본 근거'},en:{title:'Frontend Lab development history',language:'Language',home:'Learning home',sources:'Source evidence'},ja:{title:'Frontend Lab 開発記録',language:'言語',home:'学習ホーム',sources:'原本の根拠'}} as const\ntype Locale=keyof typeof ui\nexport default function IntegratedHistory(){\n  const [lang,setLang]=useState<Locale>('ko')\n  const labels=ui[lang]\n  useEffect(()=>{const previous=document.title;document.title=labels.title;return()=>{document.title=previous}},[labels.title])\n  return <main className="integrated-history" lang={lang}>\n    <header className="history-header"><a href="/">{labels.home}</a><label>{labels.language} <select value={lang} onChange={e=>{const value=e.target.value;if(value==='ko'||value==='en'||value==='ja')setLang(value)}}><option value="ko" lang="ko">한국어</option><option value="en" lang="en">English</option><option value="ja" lang="ja">日本語</option></select></label></header>\n    <h1>{labels.title}</h1>\n    <nav aria-label={labels.title}><ol>{sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.translations[lang].title}</a></li>)}</ol></nav>\n    {sections.map(s=><section key={s.id} id={s.id} className="history-section"><h2>{s.translations[lang].title}</h2>{s.translations[lang].paragraphs.map((p,i)=><p key={i}>{p}</p>)}<h3>{labels.sources}</h3><ul>{s.evidence.map((url,i)=><li key={url}><a href={url} rel="noreferrer">{s.id+' · '+(i+1)+' · '+url.split('/').slice(6).join('/')}</a></li>)}</ul></section>)}\n  </main>\n}\n`;
}

export const input=fileURLToPath(new URL('../../docs/INTEGRATED_HISTORY.md',import.meta.url))
export const output=fileURLToPath(new URL('../src/generated/IntegratedHistory.tsx',import.meta.url))
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2)
  if(args.length>1||(args.length===1&&args[0]!=='--check'))throw Error('Usage: generate-history.mjs [--check]')
  const source=readFileSync(input,'utf8')
  let sections
  try {
    sections=parseHistory(source)
  } catch (error) {
    throw new Error(`Integrated history Markdown syntax error in ${input}: ${error instanceof Error ? error.message : String(error)}`, {cause:error})
  }
  const next=renderHistory(sections)
  if(args[0]==='--check'){
    if(readFileSync(output,'utf8')!==next)throw Error('Stale generated history; run npm run history:generate')
    console.log('History TSX matches Markdown')
  }else{
    mkdirSync(dirname(output),{recursive:true});writeFileSync(output+'.tmp',next,'utf8');renameSync(output+'.tmp',output)
    console.log('Generated history TSX')
  }
}
