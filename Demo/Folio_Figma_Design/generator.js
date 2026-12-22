/* Native Figma design generator. Content and original image bytes are bundled into code.js. */
const COLORS={ink:'#111111',muted:'#777777',paper:'#FFFFFF',cream:'#F8F6EE',cta:'#F2F0E6',line:'#E7E4DA',subtle:'#F1EFE8',olive:'#777B5F'};
const fonts={Regular:{family:'Inter',style:'Regular'},Medium:{family:'Inter',style:'Medium'},'Semi Bold':{family:'Inter',style:'Semi Bold'},Bold:{family:'Inter',style:'Bold'}};
const TYPE={
  'Display/Desktop':[68,76,'Bold',-4], 'Display/Tablet':[54,62,'Bold',-3], 'Display/Mobile':[44,50,'Bold',-2.5],
  'Heading/CTA Desktop':[42,50,'Bold',-2], 'Heading/CTA Mobile':[32,39,'Bold',-1.2],
  'Heading/Article':[21,28,'Semi Bold',-.4], 'Body/Large':[18,28,'Regular',0], 'Body/Default':[16,25,'Regular',0],
  'Body/Small':[14,22,'Regular',0], 'Label/Category':[13,20,'Medium',0], 'Label/Date':[13,20,'Regular',0],
  'Label/Nav':[15,22,'Medium',0], 'Label/Button':[14,20,'Semi Bold',0], 'Brand/Wordmark':[25,30,'Bold',-1.1],
  'Footer/Heading':[14,22,'Semi Bold',0]
};
let vars={}, styles={}, tasks=[], masters={}, images=[];
const categories=['All Posts','Technology','Business','Lifestyle','Education','Design'];
const navLinks=['Home','Blogs','About','Contact'];
function rgb(hex){return {r:parseInt(hex.slice(1,3),16)/255,g:parseInt(hex.slice(3,5),16)/255,b:parseInt(hex.slice(5,7),16)/255};}
function paint(key){let p={type:'SOLID',color:rgb(COLORS[key])};return vars[key]?figma.variables.setBoundVariableForPaint(p,'color',vars[key]):p;}
function fill(n,key){n.fills=key?[paint(key)]:[];return n;}
function attach(parent,n){parent.appendChild(n);return n;}
function auto(n,{direction='VERTICAL',width=0,height=0,gap=0,pad=0,align='MIN',justify='MIN',hugWidth=false,hugHeight=true}={}){
  n.layoutMode=direction;
  n.resizeWithoutConstraints(width||10,height||10);
  const p=Array.isArray(pad)?pad:[pad,pad,pad,pad];
  n.paddingTop=p[0];n.paddingRight=p[1];n.paddingBottom=p[2];n.paddingLeft=p[3];
  n.itemSpacing=gap;
  n.primaryAxisSizingMode=(direction==='VERTICAL'?hugHeight:hugWidth)?'AUTO':'FIXED';
  n.counterAxisSizingMode=(direction==='VERTICAL'?hugWidth:hugHeight)?'AUTO':'FIXED';
  n.primaryAxisAlignItems=justify;n.counterAxisAlignItems=align;
  n.clipsContent=false;
  return n;
}
function frame(parent,name,opts={},key=null){const n=attach(parent,figma.createFrame());n.name=name;fill(n,key);auto(n,opts);return n;}
function comp(parent,name,opts={},key=null){const n=attach(parent,figma.createComponent());n.name=name;fill(n,key);auto(n,opts);return n;}
function txt(parent,name,chars,style,ink='ink',width=null,center=false){
  const n=attach(parent,figma.createText());n.name=name;
  const [size,lh,f,ls]=TYPE[style];n.fontName=fonts[f];n.fontSize=size;n.lineHeight={unit:'PIXELS',value:lh};n.letterSpacing={unit:'PIXELS',value:ls};
  n.characters=chars;n.fills=[paint(ink)];n.textAlignHorizontal=center?'CENTER':'LEFT';
  n.textAutoResize='WIDTH_AND_HEIGHT';
  if(width!=null){n.resize(width,n.height);n.textAutoResize='HEIGHT';}
  if(styles[style])tasks.push(n.setTextStyleIdAsync(styles[style].id));
  return n;
}
function rect(parent,name,w,h,key,rad=0){let n=attach(parent,figma.createRectangle());n.name=name;n.resize(w,h);n.cornerRadius=rad;fill(n,key);return n;}
function imageFill(node,index){node.fills=[{type:'IMAGE',scaleMode:'FILL',imageHash:images[index].hash}];}
function instance(parent,c,name){const i=attach(parent,c.createInstance());i.name=name||c.name;return i;}
function setText(i,name,value){const n=i.findOne(x=>x.type==='TEXT'&&x.name===name);if(n)n.characters=value;}
function icon(parent,name,svg,w=20,h=w){const n=attach(parent,figma.createNodeFromSvg(svg));n.name=name;n.resize(w,h);return n;}
const ICONS={
  logo:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><rect width="28" height="28" rx="8" fill="#111111"/><path d="M7 8.5c2.5-.7 4.9.1 7 2v10c-2.1-1.8-4.5-2.6-7-2V8.5Zm14 0c-2.5-.7-4.9.1-7 2v10c2.1-1.8 4.5-2.6 7-2V8.5Z" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  menu:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><path d="M4 6h14M4 11h14M4 16h14" stroke="#111" stroke-width="1.8" stroke-linecap="round"/></svg>',
  instagram:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect x="2.5" y="2.5" width="15" height="15" rx="4" fill="none" stroke="#111" stroke-width="1.5"/><circle cx="10" cy="10" r="3.5" fill="none" stroke="#111" stroke-width="1.5"/><circle cx="14.6" cy="5.5" r="1" fill="#111"/></svg>',
  linkedin:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect x="2.5" y="2.5" width="15" height="15" rx="2.5" fill="none" stroke="#111" stroke-width="1.5"/><path d="M6 9v5.5M9.2 14.5V9m0 2.1c.8-3 4.8-2.9 4.8.1v3.3" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="6.4" r=".9" fill="#111"/></svg>',
  x:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><path d="M4 3.5h3.8L16 16.5h-3.8L4 3.5Zm12 0L4 16.5" fill="none" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  arrow:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
function button(parent,name,label,variant='primary',arrow=false){const n=instance(parent,masters[variant+(arrow?'Arrow':'')],name);setText(n,'Label',label);return n;}
function pill(parent,label,active){const n=instance(parent,masters[active?'pillActive':'pillIdle'],label);setText(n,'Label',label);return n;}
function createButton(p,name,variant,withArrow=false){
  const active=variant==='primary';
  let n=comp(p,name,{direction:'HORIZONTAL',hugWidth:true,hugHeight:true,gap:8,pad:[13,23,13,23],align:'CENTER'},active?'ink':null);
  n.cornerRadius=28;
  if(!active){n.strokes=[paint('line')];n.strokeWeight=1.2;n.strokeAlign='INSIDE';}
  txt(n,'Label',withArrow?'Explore Blogs':active?'Login':'Load More','Label/Button',active?'paper':'ink');
  if(withArrow)icon(n,'Arrow right',ICONS.arrow,16);
  return n;
}
function createPill(p,active){let n=comp(p,'Filter / '+(active?'Active':'Default'),{direction:'HORIZONTAL',hugWidth:true,hugHeight:true,pad:[10,17,10,17],align:'CENTER'},active?'ink':'subtle');n.cornerRadius=24;txt(n,'Label',active?'All Posts':'Technology','Label/Category',active?'paper':'ink');return n;}
function logo(p){return instance(p,masters.logo,'Folio logo');}
function createLogo(p){let n=comp(p,'Brand / Logo',{direction:'HORIZONTAL',hugWidth:true,hugHeight:true,gap:8,align:'CENTER'});icon(n,'Open book mark',ICONS.logo,28);txt(n,'Wordmark','folio.','Brand/Wordmark');return n;}
const SPECS={
 Desktop:{w:1440,margin:120,columns:3,gap:24,card:384,cover:288,hero:'Display/Desktop',cta:'Heading/CTA Desktop'},
 Tablet:{w:768,margin:36,columns:2,gap:22,card:337,cover:253,hero:'Display/Tablet',cta:'Heading/CTA Mobile'},
 Mobile:{w:390,margin:20,columns:1,gap:22,card:350,cover:262,hero:'Display/Mobile',cta:'Heading/CTA Mobile'}
};
function createCard(p,kind,s){
  let c=comp(p,'Article Card / '+kind,{width:s.card,gap:12});
  let photo=rect(c,'Cover Image',s.card,s.cover,null,12);imageFill(photo,0);
  let body=frame(c,'Article details',{width:s.card,gap:5});
  txt(body,'Category',ARTICLES[0].category,'Label/Category','muted',s.card);
  // A fixed 56px title slot keeps cards aligned when titles wrap over two lines.
  let titleBox=frame(body,'Title slot',{width:s.card,height:56,hugHeight:false,gap:0});
  txt(titleBox,'Article title',ARTICLES[0].title,'Heading/Article','ink',s.card);
  txt(body,'Publication date',ARTICLES[0].date,'Label/Date','muted',s.card);
  return c;
}
function createNav(p,device,s){
  const width=s.w-s.margin*2;
  let n=comp(p,'Navigation / '+device,{direction:'HORIZONTAL',width,height:device==='Mobile'?68:78,hugHeight:false,align:'CENTER',justify:'SPACE_BETWEEN'});
  if(device==='Mobile'){
    logo(n);let right=frame(n,'Mobile actions',{direction:'HORIZONTAL',hugWidth:true,gap:15,align:'CENTER'});
    button(right,'Login','Login');icon(right,'Menu',ICONS.menu,22);
  } else {
    const side=device==='Desktop'?180:110;
    const left=frame(n,'Logo area',{direction:'HORIZONTAL',width:side,align:'CENTER'});logo(left);
    const links=frame(n,'Navigation links',{direction:'HORIZONTAL',hugWidth:true,align:'CENTER',gap:device==='Desktop'?32:21});
    for(const label of navLinks)txt(links,label,label,'Label/Nav',label==='Home'?'ink':'muted');
    const right=frame(n,'Login area',{direction:'HORIZONTAL',width:side,justify:'MAX',align:'CENTER'});button(right,'Login','Login');
  }
  return n;
}
function section(parent,name,width,gap=0,align='MIN'){return frame(parent,name,{width,gap,align});}
function hero(root,device,s){
  const w=s.w-s.margin*2, mobile=device==='Mobile';
  let n=frame(root,'Hero',{width:w,gap:mobile?17:22,align:'CENTER',pad:[mobile?38:device==='Tablet'?49:57,0,mobile?11:14,0]});
  txt(n,'Hero headline','Ideas Worth Reading.',s.hero,'ink',w,true);
  txt(n,'Hero description','Discover stories, explore fresh perspectives, and learn something new every day.',mobile?'Body/Default':'Body/Large','muted',mobile?w:610,true);
  let filters=frame(n,'Category filters',{width:w,align:'CENTER',gap:8,pad:[mobile?7:11,0,0,0]});
  let chunks=mobile?[categories.slice(0,3),categories.slice(3)]:[categories];
  chunks.forEach((chunk,i)=>{
    let row=frame(filters,'Filter row '+(i+1),{direction:'HORIZONTAL',hugWidth:true,align:'CENTER',gap:7});
    chunk.forEach(c=>pill(row,c,c==='All Posts'));
  });
}
function blog(root,device,s){
  const w=s.w-s.margin*2;
  let grid=section(root,'Blog articles',w,device==='Desktop'?38:30,'CENTER');
  for(let base=0;base<ARTICLES.length;base+=s.columns){
    const r=frame(grid,'Article row '+(1+Math.floor(base/s.columns)),{direction:'HORIZONTAL',width:w,gap:s.gap,align:'MIN'});
    for(let i=base;i<Math.min(base+s.columns,ARTICLES.length);i++){
      const a=ARTICLES[i], c=instance(r,masters['card'+device],a.title);
      let cover=c.findOne(x=>x.type==='RECTANGLE'&&x.name==='Cover Image');imageFill(cover,i);
      setText(c,'Category',a.category);setText(c,'Article title',a.title);setText(c,'Publication date',a.date);
    }
  }
  let more=frame(grid,'Load more action',{width:w,align:'CENTER',pad:[5,0,0,0]});
  button(more,'Load More','Load More','secondary');
}
function cta(root,device,s){
  const w=s.w-s.margin*2,mobile=device==='Mobile',tab=device==='Tablet';
  const pad=mobile?25:tab?32:52;
  let n=frame(root,'Call to action',{width:w,direction:mobile?'VERTICAL':'HORIZONTAL',align:'CENTER',justify:mobile?'MIN':'SPACE_BETWEEN',gap:mobile?20:24,pad:[mobile?30:tab?35:45,pad,mobile?12:tab?35:45,pad]},'cta');n.cornerRadius=20;
  const copyWidth=mobile?w-2*pad:tab?310:550;
  let copy=frame(n,'CTA copy',{width:copyWidth,gap:15});
  txt(copy,'CTA heading','Discover Your Next Great Read.',s.cta,'ink',copyWidth);
  txt(copy,'CTA description','Fresh perspectives, thoughtful stories, and ideas to inspire your everyday life.',mobile?'Body/Default':'Body/Large','muted',copyWidth);
  let action=frame(copy,'CTA action',{direction:'HORIZONTAL',hugWidth:true,align:'CENTER',pad:[4,0,0,0]});button(action,'Explore Blogs','Explore Blogs','primary',true);
  let ill=icon(n,'Editorial illustration · editable book vectors',ILLUSTRATION,mobile?280:tab?266:440,mobile?155.3:tab?147.5:244);
}
function footerColumn(parent,label,links,w){
  let n=frame(parent,label+' links',{width:w,gap:11});
  txt(n,label,label,'Footer/Heading');
  for(const link of links)txt(n,link,link,'Body/Small','muted');
  return n;
}
function footer(root,device,s){
  const w=s.w-2*s.margin,mobile=device==='Mobile',tab=device==='Tablet';
  const n=frame(root,'Footer',{width:w,gap:31,pad:[mobile?12:20,0,mobile?16:22,0]});
  const tops=frame(n,'Footer groups',{width:w,direction:mobile?'VERTICAL':'HORIZONTAL',gap:mobile?26:tab?24:48,align:'MIN',justify:mobile?'MIN':'SPACE_BETWEEN'});
  const brandW=mobile?w:tab?208:310;
  const brand=frame(tops,'Brand information',{width:brandW,gap:13});logo(brand);
  txt(brand,'Brand description','Thoughtful stories for curious minds. A little inspiration for every day.','Body/Small','muted',brandW);
  if(mobile){
    const cols=frame(tops,'Link columns',{direction:'HORIZONTAL',width:w,gap:20,justify:'SPACE_BETWEEN'});
    footerColumn(cols,'Explore',navLinks,145);footerColumn(cols,'Categories',categories.slice(1),159);
  } else {
    footerColumn(tops,'Explore',navLinks,tab?105:150);
    footerColumn(tops,'Categories',categories.slice(1),tab?120:165);
  }
  let socials=frame(tops,'Social media',{width:mobile?w:tab?185:200,gap:13});
  txt(socials,'Follow us','Follow us','Footer/Heading');
  let icons=frame(socials,'Social icons',{direction:'HORIZONTAL',hugWidth:true,align:'CENTER',gap:18});
  for (let k of ['instagram','linkedin','x'])icon(icons,k,ICONS[k],20);
  rect(n,'Footer divider',w,1,'line');
  let bottom=frame(n,'Copyright row',{width:w,direction:mobile?'VERTICAL':'HORIZONTAL',gap:mobile?12:16,justify:mobile?'MIN':'SPACE_BETWEEN',align:mobile?'MIN':'CENTER'});
  txt(bottom,'Copyright','© 2026 Folio. All rights reserved.','Body/Small','muted');
  let misc=frame(bottom,'Legal links',{direction:'HORIZONTAL',hugWidth:true,gap:20});
  txt(misc,'Privacy Policy','Privacy Policy','Body/Small','muted');txt(misc,'Terms of Use','Terms of Use','Body/Small','muted');
}
function makeLanding(page,device,s){
  const full=attach(page,figma.createFrame());full.name=device+' · '+s.w+'px';
  auto(full,{width:s.w,gap:device==='Desktop'?50:device==='Tablet'?38:32,pad:[0,s.margin,0,s.margin],align:'CENTER'});
  full.fills=[{type:'GRADIENT_LINEAR',gradientTransform:[[0,1,0],[1,0,0]],gradientStops:[
    {position:0,color:{...rgb(COLORS.cream),a:1}},
    {position:.18,color:{...rgb(COLORS.paper),a:1}},
    {position:1,color:{...rgb(COLORS.paper),a:1}}
  ]}];
  full.clipsContent=true;
  instance(full,masters['nav'+device],'Navigation');
  hero(full,device,s);blog(full,device,s);
  // Deliberate breathing room before the CTA.
  const ctaWrap=frame(full,'CTA section',{width:s.w-s.margin*2,gap:0,pad:[device==='Desktop'?22:7,0,0,0]});
  cta(ctaWrap,device,s);footer(full,device,s);
  return full;
}
async function main(){
  figma.notify('Building Folio design…');
  await Promise.all(Object.values(fonts).map(f=>figma.loadFontAsync(f)));
  const collection=figma.variables.createVariableCollection('Folio / Color tokens');
  for(const key of Object.keys(COLORS)){
    let v=figma.variables.createVariable(key,collection,'COLOR');v.setValueForMode(collection.defaultModeId,{...rgb(COLORS[key]),a:1});vars[key]=v;
  }
  for(const [name,[size,lh,f,ls]] of Object.entries(TYPE)){
    const st=figma.createTextStyle();st.name='Folio / '+name;st.fontName=fonts[f];st.fontSize=size;st.lineHeight={unit:'PIXELS',value:lh};st.letterSpacing={unit:'PIXELS',value:ls};styles[name]=st;
  }
  images=IMAGE_BYTES.map(b=>figma.createImage(figma.base64Decode(b)));
  const pages=figma.createPage();pages.name='Folio · Landing Pages';
  const system=figma.createPage();system.name='Folio · Design System';
  await figma.setCurrentPageAsync(system);
  const board=frame(system,'Component library',{width:1440,gap:38,pad:40},'cream');
  txt(board,'Design system title','Folio / Design system','Heading/CTA Desktop');
  txt(board,'Design system description','Reusable components, Inter typography and editable color tokens.','Body/Large','muted');
  let colorsRow=frame(board,'Color variables',{direction:'HORIZONTAL',width:1360,gap:18});
  for(let [k,v] of Object.entries(COLORS)){let sw=frame(colorsRow,k,{width:150,gap:7});rect(sw,k,150,74,k,8);txt(sw,'Token',k+'  '+v,'Label/Category');}
  let primitives=frame(board,'Component masters · Primitives',{direction:'HORIZONTAL',width:1360,gap:24,align:'CENTER'});
  masters.logo=createLogo(primitives);
  masters.primary=createButton(primitives,'Button / Primary','primary');
  masters.primaryArrow=createButton(primitives,'Button / Primary with Arrow','primary',true);
  masters.secondary=createButton(primitives,'Button / Secondary','secondary');
  masters.pillActive=createPill(primitives,true);masters.pillIdle=createPill(primitives,false);
  let cards=frame(board,'Component masters · Article cards',{direction:'HORIZONTAL',width:1360,gap:24,align:'MIN'});
  for(const [kind,s] of Object.entries(SPECS))masters['card'+kind]=createCard(cards,kind,s);
  await Promise.all(tasks); tasks=[];
  const navs=frame(board,'Component masters · Navigation',{width:1360,gap:24},'paper');
  for(const [kind,s] of Object.entries(SPECS))masters['nav'+kind]=createNav(navs,kind,s);
  const typeboard=frame(board,'Typography specimen',{width:1360,gap:12});
  for(const key of Object.keys(TYPE))txt(typeboard,key,key+'  —  Thoughtful stories for curious minds.',key,'ink',1280);
  await Promise.all(tasks); tasks=[];
  await figma.setCurrentPageAsync(pages);
  let x=0,frames=[];
  for(const [kind,s] of Object.entries(SPECS)){const f=makeLanding(pages,kind,s);f.x=x;f.y=0;x+=s.w+96;frames.push(f);}
  await Promise.all(tasks);
  figma.currentPage.selection=[frames[0]];
  figma.viewport.scrollAndZoomIntoView([frames[0]]);
  figma.closePlugin('Folio: desktop, tablet, mobile and design system created.');
}
main().catch(error=>{console.error(error);figma.closePlugin('Design generation stopped: '+(error.message||String(error)));});
