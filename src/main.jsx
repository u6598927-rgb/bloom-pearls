import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ShoppingBag,Menu,X,MessageCircle,Instagram,Mail} from 'lucide-react';
import {SITE,colors,cats,products,faqs} from './data';
import './styles.css';
import logo from './logo.jpg';
import logoSmall from './logo-small.jpg';
document.head.insertAdjacentHTML('beforeend',`<link rel="icon" href="${logoSmall}">`);

const money=n=>n==null?'Price to be added':`PKR ${n.toLocaleString()}`;
const load=()=>{try{const c=JSON.parse(localStorage.getItem('bloom-cart'));return Array.isArray(c)?c.filter(i=>products.some(p=>p.id===i.id)):[]}catch{return[]}};

const Flower=({x,y,r=20,c,rot=0})=><g transform={`translate(${x} ${y}) rotate(${rot})`}>{[0,72,144,216,288].map(a=><ellipse key={a} cy={-r*.6} rx={r*.48} ry={r*.65} fill={c} stroke="#fff8" transform={`rotate(${a})`}/>)}<circle r={r*.3} fill="#C5A15B"/></g>;
const Pearl=({x,y,r=6})=><circle cx={x} cy={y} r={r} fill="url(#pearl)" stroke="#d9c6bd" strokeWidth=".6"/>;
const arc=(n,cx,cy,rx,ry,from,to)=>Array.from({length:n},(_,i)=>{const a=(from+(to-from)*i/(n-1))*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
function Shape({art,c}){
 const pearls=pts=>pts.map(([x,y],i)=><Pearl key={i} x={x} y={y}/>);
 const blooms=(pts,r)=>pts.map(([x,y],i)=><Flower key={i} x={x} y={y} r={r} c={c} rot={i*27}/>);
 if(art==='ring')return <>{pearls(arc(44,200,200,112,112,0,352))}{blooms(arc(8,200,200,112,112,0,315),29)}</>;
 if(art==='necklace')return <>{pearls(arc(34,200,80,125,200,5,175))}{blooms(arc(5,200,80,125,200,55,125),31)}</>;
 if(art==='bracelet')return <>{pearls(arc(36,200,200,130,70,0,350))}{blooms([[160,268],[200,272],[240,268]],29)}</>;
 if(art==='clip')return <><path d="M80 260 Q200 180 320 160" stroke="#C5A15B" strokeWidth="9" fill="none"/>{blooms([[145,224],[210,192],[270,180]],42)}{pearls([[178,245],[245,220],[105,262],[318,142]])}</>;
 const drops=[130,270].map(x=><g key={x}><Flower x={x} y={art==='set'?255:130} r={art==='set'?20:38} c={c}/>{pearls(art==='set'?[[x,285],[x,300]]:[[x,185],[x,205],[x,225]])}<Pearl x={x} y={art==='set'?322:254} r={art==='set'?11:21}/></g>);
 return <>{art==='set'&&<>{pearls(arc(28,200,40,105,150,10,170))}{blooms(arc(3,200,40,105,150,65,115),30)}</>}{drops}</>}

function Art({p,color=p.color,view=0}){
 if(p.image&&view===0)return <img className="art" src={p.image} alt={p.name} loading="lazy"/>;
 return <svg className="art" viewBox={['0 0 400 400','70 100 260 260','30 30 340 340'][view]} role="img" aria-label={`Illustration of ${p.name} in ${color}`}>
 <defs><radialGradient id="pearl" cx=".35" cy=".3"><stop stopColor="#fff"/><stop offset="1" stopColor="#e4d3cc"/></radialGradient></defs>
 <rect width="400" height="400" fill={view===2?'#E9DCCB':'#F2EADC'}/><circle cx="200" cy="200" r="165" fill="#FBF7EF" stroke="#C9AE78"/><Shape art={p.art} c={colors[color]}/></svg>}

function Send({text,label='Order on WhatsApp'}){const[show,setShow]=useState(false);const[copied,setCopied]=useState('');
 if(SITE.whatsapp)return <a className="btn line" target="_blank" rel="noreferrer" href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`}><MessageCircle size={17}/>{label}</a>;
 return <div><button type="button" className="btn line" onClick={()=>setShow(true)}><MessageCircle size={17}/>{label}</button>{show&&<div className="note" role="status"><p>Our WhatsApp number is coming soon. Your message is ready to copy:</p><textarea readOnly rows="5" value={text} aria-label="Prepared message"/><button type="button" className="link" onClick={()=>navigator.clipboard.writeText(text).then(()=>setCopied('Copied'),()=>setCopied('Select the text to copy it'))}>Copy message</button> {copied}</div>}</div>}