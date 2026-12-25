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
 <rect width="400" height="400" fill={view===2?'#F3DEE0':'#FBEDE7'}/><circle cx="200" cy="200" r="165" fill="#FFFDF8" stroke="#C5A15B"/><Shape art={p.art} c={colors[color]}/></svg>}

const Sprig=({className})=><svg className={'sprig '+className} viewBox="0 0 200 200" aria-hidden="true"><path d="M5 195Q70 130 180 30" fill="none" stroke="#C5A15B" strokeWidth="1.5"/>{[[45,150],[85,125],[110,85],[150,70]].map(([x,y],i)=><ellipse key={i} cx={x+(i%2?14:-10)} cy={y} rx="16" ry="7" fill="#b9bfa4" transform={`rotate(${i%2?15:-65} ${x} ${y})`}/>)}<Flower x={175} y={36} r={24} c="#E8C1C4"/><Flower x={95} y={108} r={17} c="#A66D8D"/><Flower x={38} y={165} r={20} c="#E8C1C4"/></svg>;

function Send({text,label='Order on WhatsApp'}){const[show,setShow]=useState(false);const[copied,setCopied]=useState('');
 if(SITE.whatsapp)return <a className="btn line" target="_blank" rel="noreferrer" href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`}><MessageCircle size={17}/>{label}</a>;
 return <div><button type="button" className="btn line" onClick={()=>setShow(true)}><MessageCircle size={17}/>{label}</button>{show&&<div className="note" role="status"><p>Our WhatsApp number is coming soon. Your message is ready to copy:</p><textarea readOnly rows="5" value={text} aria-label="Prepared message"/><button type="button" className="link" onClick={()=>navigator.clipboard.writeText(text).then(()=>setCopied('Copied'),()=>setCopied('Select the text to copy it'))}>Copy message</button> {copied}</div>}</div>}

const Card=({p,add})=><article className="card"><a href={'#/product/'+p.id}><Art p={p}/></a><p className="cat">{p.cat}</p><h3>{p.name}</h3><p>{p.text}</p><p className="price">{money(p.price)}</p><div className="row"><a className="btn line" href={'#/product/'+p.id}>View details</a><button className="btn" onClick={()=>add(p.id,p.color,1,'')}>Add to cart</button></div></article>;
const Grid=({list,add})=><div className="grid">{list.map(p=><Card key={p.id} p={p} add={add}/>)}</div>;
const H=({t,s})=><header className="heading"><h2>{t}</h2>{s&&<p>{s}</p>}</header>;

const Story=()=><section className="band"><div className="narrow"><H t="Every Little Detail, Made With Love."/><p>Handmade jewellery carries a quiet kind of beauty. Each petal is placed and each pearl is threaded with care, so a piece feels personal from the first time you wear it.</p><p>Choose your colours, share your occasion, and let us shape flowers and pearls around your idea.</p><a className="btn" href="#/custom">Design your own</a></div></section>;
function Gallery(){return <section className="wrap"><H t="From our flower table" s="Design illustrations of the styles we make."/><div className="gallery">{products.map((p,i)=><a key={p.id} href={'#/product/'+p.id}><Art p={p} view={i%2?1:2}/><span>{p.name}</span></a>)}</div><div className="center"><h3>Follow along on Instagram</h3>{SITE.instagram?<a className="btn" href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/>Follow us</a>:<span className="btn off"><Instagram size={17}/>Follow us: link coming soon</span>}</div></section>}

const Home=({add})=><><section className="hero"><Sprig className="tl"/><Sprig className="br"/><div className="wrap split"><div><p className="script">Floral jewellery · Hair accessories · Gajras</p><h1>Bloom Your Style</h1><p className="lead">Handcrafted Floral Jewellery & Timeless Accessories, Made With Love.</p><div className="row"><a className="btn" href="#/collections">Explore collection</a><a className="btn line" href="#/shop">Shop now</a></div></div><img className="herologo" src={logo} alt="Bloom & Pearls logo: floral jewellery, hair accessories and gajras"/></div></section>
<section className="wrap"><H t="Shop by collection"/><div className="circles">{cats.map((c,i)=><a key={c} href={'#/shop/'+i}><Art p={products[i]} view={1}/><span>{c}</span></a>)}</div></section>
<section className="wrap"><H t="Pieces to fall for"/><Grid list={products.slice(0,3)} add={add}/></section><Story/><Gallery/></>;

function Shop({cat,add}){return <section className="wrap"><H t={cats[cat]||'Shop all pieces'}/><nav className="filters" aria-label="Categories"><a href="#/shop" aria-current={!cats[cat]}>All</a>{cats.map((c,i)=><a key={c} href={'#/shop/'+i} aria-current={cats[cat]===c}>{c}</a>)}</nav><Grid list={products.filter(p=>!cats[cat]||p.cat===cats[cat])} add={add}/></section>}

function Product({p,add}){const[color,setColor]=useState(p.color);const[view,setView]=useState(0);const[qty,setQty]=useState(1);const[note,setNote]=useState('');
 return <><section className="wrap split top"><div><Art p={p} color={color} view={view}/><div className="thumbs">{[0,1,2].map(v=><button key={v} aria-label={'View '+(v+1)} aria-pressed={v===view} onClick={()=>setView(v)}><Art p={p} color={color} view={v}/></button>)}</div></div>
 <div><p className="cat">{p.cat}</p><h1 className="small">{p.name}</h1><p className="price">{money(p.price)}</p><p>{p.text}</p><fieldset><legend>Colour: {color}</legend>{Object.entries(colors).map(([n,c])=><button key={n} className="swatch" style={{background:c}} aria-label={n} aria-pressed={n===color} onClick={()=>{setColor(n);setView(v=>p.image&&!v?2:v)}}/>)}</fieldset>
 <label>Customisation (size, initials, date)<textarea rows="3" value={note} onChange={e=>setNote(e.target.value)}/></label>
 <label>Quantity<input type="number" min="1" max="50" value={qty} onChange={e=>setQty(Math.min(50,Math.max(1,parseInt(e.target.value)||1)))}/></label>
 <div className="row"><button className="btn" onClick={()=>add(p.id,color,qty,note)}>Add to cart</button><Send text={`Hello Bloom.pearls, I would like to order ${qty} x ${p.name} in ${color}. ${note}`}/></div></div></section>
 <section className="wrap"><H t="You may also like"/><Grid list={products.filter(x=>x.id!==p.id).slice(0,3)} add={add}/></section></>}

function Form({custom}){const[v,set]=useState({name:'',phone:'',occasion:'',color:'',message:''});const[err,setErr]=useState({});const[text,setText]=useState('');
 const field=(k,label,opts,area)=>{const props={value:v[k],'aria-invalid':!!err[k],name:k,onChange:e=>{set({...v,[k]:e.target.value});setText('')}};return <label>{label}{opts?<select {...props}><option value="">Select</option>{opts.map(o=><option key={o}>{o}</option>)}</select>:area?<textarea rows="4" {...props}/>:<input {...props}/>}{err[k]&&<span className="error" role="alert">{err[k]}</span>}</label>};
 const submit=e=>{e.preventDefault();const x={};if(v.name.trim().length<2)x.name='Enter your name.';if(!/^\+?[\d\s-]{10,16}$/.test(v.phone))x.phone='Enter a phone number with 10 or more digits.';if(custom&&!v.occasion)x.occasion='Choose an occasion.';if(custom&&!v.color)x.color='Choose a colour.';if(v.message.trim().length<10)x.message='Write at least 10 characters.';setErr(x);setText(Object.keys(x).length?'':`Hello Bloom.pearls!\nName: ${v.name}\nPhone: ${v.phone}${custom?`\nOccasion: ${v.occasion}\nColour: ${v.color}`:''}\n${v.message}`)};
 return <form noValidate onSubmit={submit}>{field('name','Your name')}{field('phone','Phone / WhatsApp number')}{custom&&field('occasion','Occasion',['Mehndi','Nikah / Wedding','Eid','Birthday','Party','Everyday','Other'])}{custom&&field('color','Preferred colour',[...Object.keys(colors),'Other (described below)'])}{field('message',custom?'Describe your gajra or design':'How can we help?',null,true)}<button className="btn">Prepare my message</button>{text&&<Send key={text} text={text} label="Send on WhatsApp"/>}</form>}

function Cart({cart,setCart}){const items=cart.map(i=>({...i,p:products.find(p=>p.id===i.id)}));const[step,setStep]=useState(false);const[d,setD]=useState({name:'',phone:'',address:''});const[error,setError]=useState('');
 const known=items.every(i=>i.p.price!=null);const total=known?money(items.reduce((s,i)=>s+i.qty*i.p.price,0)):'To be confirmed';
 const text=`Hello Bloom.pearls, my order:\n${items.map(i=>`- ${i.qty} x ${i.p.name} (${i.color}) ${i.note}`).join('\n')}\nSubtotal: ${total}\nName: ${d.name}\nPhone: ${d.phone}\nAddress: ${d.address}`;
 const[ready,setReady]=useState(false);
 if(!items.length)return <section className="narrow center"><H t="Your cart is waiting to bloom"/><a className="btn" href="#/shop">Browse the shop</a></section>;
 return <section className="wrap split top"><div><H t={step?'Checkout':'Your cart'}/>{step?<form noValidate onSubmit={e=>{e.preventDefault();const ok=d.name.trim().length>1&&/^\+?[\d\s-]{10,16}$/.test(d.phone)&&d.address.trim().length>5;setError(ok?'':'Enter your name, a valid phone number and your delivery address.');setReady(ok)}}>{[['name','Full name'],['phone','Phone number'],['address','Delivery address']].map(([k,l])=><label key={k}>{l}<input name={k} value={d[k]} onChange={e=>{setD({...d,[k]:e.target.value});setReady(false)}}/></label>)}<p className="error" role="alert">{error}</p><button className="btn">Review order message</button>{ready&&<Send key={text} text={text} label="Send order on WhatsApp"/>}<button type="button" className="link" onClick={()=>setStep(false)}>Back to cart</button></form>:
 items.map((i,n)=><div className="item" key={n}><Art p={i.p} color={i.color}/><div><h3>{i.p.name}</h3><p>{i.color}. {i.note}</p><div className="row">{[-1,1].map(q=><button key={q} className="qty" aria-label={q<0?'Decrease':'Increase'} onClick={()=>setCart(cart.map((c,k)=>k===n?{...c,qty:Math.max(1,c.qty+q)}:c))}>{q<0?'−':'+'}</button>)}<span>Qty {i.qty}</span><button className="link" onClick={()=>setCart(cart.filter((_,k)=>k!==n))}>Remove</button></div></div></div>)}</div>
 <aside className="summary"><h3>Order summary</h3>{items.map((i,n)=><p key={n}>{i.qty} × {i.p.name}</p>)}<p className="price">Subtotal: {total}</p><p>Delivery and final price are confirmed on WhatsApp. No payment is taken on this site.</p>{!step&&<button className="btn" onClick={()=>setStep(true)}>Checkout</button>}</aside></section>}

const nav=[['','Home'],['shop','Shop'],['collections','Collections'],['about','About Us'],['custom','Custom Order'],['contact','Contact']];
function App(){const[hash,setHash]=useState(location.hash);const[menu,setMenu]=useState(false);const[cart,setCart]=useState(load);const[toast,setToast]=useState('');
 useEffect(()=>{const f=()=>{setHash(location.hash);setMenu(false);setToast('');scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 useEffect(()=>{try{localStorage.setItem('bloom-cart',JSON.stringify(cart))}catch{}},[cart]);
 const[,page='',arg]=hash.split('/');const product=page==='product'&&products.find(p=>p.id===arg);
 useEffect(()=>{document.title=`${product?product.name:(nav.find(n=>n[0]===page)?.[1]||'Cart')} | Bloom.pearls`},[hash]);
 const add=(id,color,qty,note)=>{setCart(c=>{const n=c.findIndex(i=>i.id===id&&i.color===color&&i.note===note);return n<0?[...c,{id,color,qty,note}]:c.map((i,k)=>k===n?{...i,qty:i.qty+qty}:i)});setToast('Added to your cart')};
 const count=cart.reduce((s,i)=>s+i.qty,0);
 const view=product?<Product key={arg} p={product} add={add}/>:page==='shop'?<Shop cat={arg} add={add}/>:page==='collections'?<><section className="wrap"><H t="Our collections"/><div className="circles big">{cats.map((c,i)=><a key={c} href={'#/shop/'+i}><Art p={products[i]}/><span>{c}</span></a>)}</div></section><Gallery/></>:page==='about'?<><Story/><Gallery/></>:page==='custom'?<section className="narrow"><H t="Made just for you" s="Tell us your colours, occasion and idea."/><Form custom/></section>:page==='contact'?<section className="wrap split top"><div><H t="We’re here to help"/><Form/></div><div><h3>Reach us</h3><Send text="Hello Bloom.pearls, I need help with an order." label="Chat on WhatsApp"/><p><Instagram size={16}/> {SITE.instagram?<a href={SITE.instagram}>Instagram</a>:'Instagram link coming soon'}</p><p><Mail size={16}/> <a href={'mailto:'+SITE.email}>{SITE.email}</a></p><h3>Questions</h3>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>:page==='cart'?<Cart cart={cart} setCart={setCart}/>:<Home add={add}/>;
 return <><nav className="nav"><a className="logo brand" href="#/"><img src={logoSmall} alt=""/>Bloom.pearls</a><div className={menu?'links open':'links'}>{nav.map(([u,n])=><a key={n} href={'#/'+u} aria-current={page===u?'page':undefined}>{n}</a>)}</div><a className="bag" href="#/cart" aria-label={`Cart, ${count} items`}><ShoppingBag/><b>{count}</b></a><button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></nav>
 <main key={hash}>{view}</main>{toast&&<div className="toast" role="status">{toast} <a href="#/cart">View cart</a><button aria-label="Dismiss" onClick={()=>setToast('')}>×</button></div>}
 <footer><img className="footlogo" src={logo} alt="Bloom & Pearls, Bloom Your Style" loading="lazy"/><p className="row mid">{nav.map(([u,n])=><a key={n} href={'#/'+u}>{n}</a>)}</p><p>© {new Date().getFullYear()} Bloom.pearls</p></footer></>}
createRoot(document.getElementById('root')).render(<App/>);
