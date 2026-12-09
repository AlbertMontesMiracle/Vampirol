const fs=require('fs');
const JSZip=require('C:/Users/albert.montes/AppData/Local/Temp/pdfx/node_modules/jszip');
const f=process.argv[2], out=process.argv[3];
JSZip.loadAsync(fs.readFileSync(f)).then(async z=>{
  const x=await z.file('word/document.xml').async('string');
  const body=x.slice(x.indexOf('<w:body>'));
  const tokens=body.match(/<w:tbl>|<\/w:tbl>|<w:tr[ >][\s\S]*?<\/w:tr>|<w:p[ >][\s\S]*?<\/w:p>/g);
  // handle tables: tokens inside table appear as tr and the paragraphs within are inside tr (regex matches tr first since it begins earlier)
  let lines=[],i=0;
  const txt=p=>(p.match(/<w:t(?: [^>]*)?>[^<]*<\/w:t>|<w:tab\/>/g)||[]).map(t=>t==='<w:tab/>'?'\t':t.replace(/<[^>]+>/g,'')).join('');
  let n=0;
  for(const t of tokens){
    if(t.startsWith('<w:tbl>')){lines.push('[TABLE]');continue}
    if(t.startsWith('</w:tbl>')){lines.push('[/TABLE]');continue}
    if(t.startsWith('<w:tr')){
      const cells=t.match(/<w:tc>[\s\S]*?<\/w:tc>/g)||[];
      lines.push('  ROW| '+cells.map(c=>txt(c)).join(' | '));continue}
    const st=(t.match(/<w:pStyle w:val="([^"]+)"/)||[])[1]||'';
    const hl=/<w:highlight/.test(t)?' [HL]':'';
    const draw=/<w:drawing>|<w:pict>/.test(t)?' [IMG]':'';
    const s=txt(t);
    lines.push(`P${n++} {${st}}${hl}${draw} ${s}`);
  }
  fs.writeFileSync(out,lines.join('\n'));
  console.log(lines.length);
});
