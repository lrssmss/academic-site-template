const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Header, Footer,
  AlignmentType, BorderStyle, PageNumber
} = require("docx");

// ---------- design (matches generate-cv.js / Sample A) ----------
const NAVY="1B2A4A", ACCENT="2E5090", GRAY="6B7280", BLACK="1F2937";
const FONT="Calibri";

// ---------- inline markdown -> TextRun[] ----------
function esc(t){ return t.replace(/\\~/g,"~").replace(/\\&/g,"&").replace(/\\-/g,"-"); }
function runs(text, base){
  base = Object.assign({size:19,color:BLACK}, base||{});
  const src = esc(text);
  const out=[];
  const re=/\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last=0,m;
  while((m=re.exec(src))){
    if(m.index>last) out.push(new TextRun({text:src.slice(last,m.index),font:FONT,size:base.size,color:base.color}));
    if(m[1]!==undefined) out.push(new TextRun({text:m[1],font:FONT,size:base.size,color:base.color,bold:true}));
    else out.push(new TextRun({text:m[2],font:FONT,size:base.size,color:base.color,italics:true}));
    last=re.lastIndex;
  }
  if(last<src.length) out.push(new TextRun({text:src.slice(last),font:FONT,size:base.size,color:base.color}));
  return out.length?out:[new TextRun({text:src,font:FONT,size:base.size,color:base.color})];
}

// ---------- styled paragraph builders ----------
function sectionHeading(t){ return new Paragraph({ spacing:{before:360,after:120}, border:{bottom:{style:BorderStyle.SINGLE,size:2,color:ACCENT,space:1}}, children:[new TextRun({text:t.toUpperCase(),font:FONT,size:24,bold:true,color:ACCENT})] }); }
function subHeading(t){ return new Paragraph({ spacing:{before:240,after:80}, children:[new TextRun({text:t,font:FONT,size:22,bold:true,color:NAVY})] }); }
function entryTitle(period,title){ return new Paragraph({ spacing:{before:160,after:40}, children:[ new TextRun({text:period,font:FONT,size:20,color:ACCENT,bold:true}), new TextRun({text:"  ",font:FONT,size:20}), ...runs(title,{size:20,color:BLACK}).map(r=>{r.root && (r.root); return r;}) ] , }); }
function nameEntry(name, rest){ return new Paragraph({ spacing:{before:140,after:20}, children:[ new TextRun({text:name,font:FONT,size:20,bold:true,color:BLACK}), new TextRun({text:" ",font:FONT,size:20}), ...runs(rest,{size:20,color:BLACK}) ] }); }
function detailLine(text){ return new Paragraph({ spacing:{before:20,after:20}, children: runs(text,{size:19,color:GRAY}) }); }
function paraLine(text){ return new Paragraph({ spacing:{before:40,after:40}, children: runs(text,{size:19,color:BLACK}) }); }
function bullet(text){ return new Paragraph({ spacing:{before:20,after:20}, indent:{left:480,hanging:240}, children:[ new TextRun({text:"• ",font:FONT,size:19,color:ACCENT}), ...runs(text,{size:19,color:BLACK}) ] }); }
function pubEntry(num, text){ const ch=[]; if(num) ch.push(new TextRun({text:num+". ",font:FONT,size:19,color:ACCENT,bold:true})); ch.push(...runs(text,{size:19,color:BLACK})); return new Paragraph({ spacing:{before:60,after:60}, indent:{left:360,hanging:360}, children:ch }); }

// entryTitle: fix (runs() already returns bold via **; but title text may have inline * ; make whole title bold)
function entryTitleBold(period,title){
  return new Paragraph({ spacing:{before:160,after:40}, children:[
    new TextRun({text:period,font:FONT,size:20,color:ACCENT,bold:true}),
    new TextRun({text:"  ",font:FONT,size:20}),
    ...runs(title,{size:20,color:BLACK}).map(r=>r) // title comes already-bold from **..**
  ]});
}

// ---------- helpers ----------
function upperRatio(s){ const L=s.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g,""); if(!L) return 0; let u=0; for(const c of L){ if(c===c.toUpperCase() && c!==c.toLowerCase()) u++; } return u/L.length; }
function isFullBold(b){ return b.startsWith("**") && b.endsWith("**") && b.length>4 && b.slice(2,-2).indexOf("**")===-1; }

// ---------- read master ----------
const cvDir = process.env.CV_DIR || ".";
let mdPath = process.env.MD_PATH;
if(!mdPath){
  const cands = fs.readdirSync(cvDir).filter(f=>new RegExp(process.env.CV_MD_PATTERN || "^CV-Master.*\\.md$").test(f)).map(f=>({f,m:fs.statSync(path.join(cvDir,f)).mtimeMs})).sort((a,b)=>b.m-a.m);
  if(!cands.length){ console.error("No master md found in "+cvDir); process.exit(1); }
  mdPath = path.join(cvDir, cands[0].f);
}
const md = fs.readFileSync(mdPath,"utf8").replace(/\r\n/g,"\n");
const blocks = md.split(/\n[ \t]*\n+/).map(b=>b.replace(/\s+$/,"")).filter(b=>b.trim().length);

// ---------- find first section ----------
let firstSec=-1;
for(let i=1;i<blocks.length;i++){ if(isFullBold(blocks[i]) && upperRatio(blocks[i].slice(2,-2))>0.6){ firstSec=i; break; } }
if(firstSec<0) firstSec=1;

const content=[];

// ---------- header ----------
content.push(new Paragraph({ spacing:{after:40}, children:[ new TextRun({text: blocks[0].replace(/\*/g,""), font:FONT, size:40, bold:true, color:NAVY}) ] }));
for(let i=1;i<firstSec;i++){
  let b=blocks[i].trim();
  if(/^\*[^*].*\*$/.test(b) && !b.startsWith("**")) continue; // skip italic "Curriculum vitae, ..."
  if(/^Professor/i.test(b)){
    content.push(new Paragraph({ spacing:{after:40}, children:[ new TextRun({text:b, font:FONT, size:24, color:ACCENT}) ] }));
  } else if(b.includes("@")){
    const parts=b.split(" · ");
    const ch=[]; parts.forEach((p,idx)=>{ ch.push(new TextRun({text:p, font:FONT, size:18, color: idx===0?ACCENT:GRAY})); if(idx<parts.length-1) ch.push(new TextRun({text:"  ·  ", font:FONT, size:18, color:GRAY})); });
    content.push(new Paragraph({ spacing:{before:40,after:40}, border:{bottom:{style:BorderStyle.SINGLE,size:4,color:NAVY,space:1}}, children:ch }));
  } else {
    content.push(new Paragraph({ spacing:{after:20}, children: runs(b,{size:/^Nationality/i.test(b)?18:20,color:GRAY}) }));
  }
}

// ---------- body ----------
let ctx=null, currentSection="";
for(let i=firstSec;i<blocks.length;i++){
  const b=blocks[i];
  // blockquote bullets
  if(b.startsWith(">")){
    b.split("\n").forEach(line=>{ let t=line.replace(/^>\s?/,"").trim(); t=t.replace(/^•\s*/,"").trim(); if(t) content.push(bullet(t)); });
    ctx="bullet"; continue;
  }
  if(isFullBold(b)){
    const inner=b.slice(2,-2);
    if(upperRatio(inner)>0.6){ content.push(sectionHeading(inner)); currentSection=inner.toUpperCase(); ctx=null; }
    else { content.push(subHeading(inner)); ctx="sub"; }
    continue;
  }
  // dated entry: **X** **Y**
  let m=b.match(/^\*\*(.+?)\*\*\s+\*\*([\s\S]+?)\*\*\s*$/);
  if(m){ content.push(entryTitleBold(m[1], m[2])); ctx="entry"; continue; }
  // numbered pub: **N.** text
  m=b.match(/^\*\*(\d+)\.\*\*\s+([\s\S]+)$/);
  if(m){ content.push(pubEntry(m[1], m[2].replace(/\n/g," "))); ctx="pub"; continue; }
  // name entry: **Name** rest...
  m=b.match(/^\*\*([^*]+)\*\*\s+([\s\S]+)$/);
  if(m){ content.push(nameEntry(m[1], m[2].replace(/\n/g," "))); ctx="entry"; continue; }
  // plain block
  const text=b.replace(/\n/g," ");
  if(/PUBLICATION/.test(currentSection) || /CONFERENCE/.test(currentSection)){
    content.push(pubEntry(null, text)); ctx="pub";
  } else if(ctx==="entry" || ctx==="detail"){
    content.push(detailLine(text)); ctx="detail";
  } else {
    content.push(paraLine(text)); ctx="para";
  }
}

// ---------- assemble ----------
const doc=new Document({
  styles:{ default:{ document:{ run:{ font:FONT, size:20, color:BLACK } } } },
  sections:[{
    properties:{ page:{ size:{width:11906,height:16838}, margin:{top:1134,right:1134,bottom:1134,left:1134} } },
    headers:{ default:new Header({ children:[ new Paragraph({ alignment:AlignmentType.RIGHT, children:[ new TextRun({text:(process.env.CV_HEADER || "Curriculum Vitae"), font:FONT, size:16, color:GRAY, italics:true}) ] }) ] }) },
    footers:{ default:new Footer({ children:[ new Paragraph({ alignment:AlignmentType.CENTER, children:[ new TextRun({text:"Page ", font:FONT, size:16, color:GRAY}), new TextRun({children:[PageNumber.CURRENT], font:FONT, size:16, color:GRAY}) ] }) ] }) },
    children:content
  }]
});

const outDocx=process.env.OUT_DOCX || "/tmp/cvbuild/out.docx";
Packer.toBuffer(doc).then(buf=>{ fs.writeFileSync(outDocx, buf); console.log("OK master="+path.basename(mdPath)+" blocks="+blocks.length+" -> "+outDocx); });
