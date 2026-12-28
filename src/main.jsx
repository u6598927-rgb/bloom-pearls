
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ShoppingBag, Menu, X, MessageCircle,
  Instagram, Mail, ArrowRight, ArrowDown, Heart,
  Flower2, ChevronDown, Sparkles, Truck, Wallet, Zap
} from 'lucide-react';

import { SITE, colors, cats, products, faqs } from './data';
import './styles.css';
import logo from './logo.jpg';
import logoSmall from './logo-small.jpg';

document.head.insertAdjacentHTML(
  'beforeend',
  `<link rel="icon" href="${logoSmall}">`
);

const money = n =>
  n == null ? 'Price to be confirmed' : `PKR ${n.toLocaleString()}`;

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('bloom-cart'));
    return Array.isArray(saved)
      ? saved.filter(i => products.some(p => p.id === i.id))
      : [];
  } catch {
    return [];
  }
};

function FlowerArt({ product, color, view = 0 }) {
  const shade = colors[color || product.color] || colors.Blush;
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div className={`flower-art view-${view}`}>
      <div className="art-orbit"></div>
      <div className="art-flower">
        {petals.map(angle => (
          <span key={angle} style={{
            transform: `rotate(${angle}deg) translateY(-35px)`,
            background: shade
          }} />
        ))}
        <i />
      </div>
      <div className="art-pearl pearl-one"></div>
      <div className="art-pearl pearl-two"></div>
      <div className="art-pearl pearl-three"></div>
      <div className="art-caption">{product.name}</div>
    </div>
  );
}

function ProductImage({ product, color, view = 0 }) {
  if (product.image) {
    return <img className="product-image" src={product.image} alt={product.name} />;
  }

  return <FlowerArt product={product} color={color} view={view} />;
}

function WhatsAppButton({ message, label = 'Order on WhatsApp' }) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  if (SITE.whatsapp) {
    return (
      <a className="button button-outline"
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank" rel="noreferrer">
        <MessageCircle size={17} /> {label}
      </a>
    );
  }

  return (
    <div>
      <button className="button button-outline" onClick={() => setShow(!show)}>
        <MessageCircle size={17} /> {label}
      </button>
      {show && (
        <div className="copy-message">
          <p>Add your WhatsApp number in data.js to enable direct ordering.</p>
          <textarea readOnly value={message} rows="4" />
          <button className="text-button" onClick={() => {
            navigator.clipboard.writeText(message);
            setCopied(true);
          }}>
            {copied ? 'Copied!' : 'Copy order message'}
          </button>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProductCard({ product, add }) {
  return (
    <article className="product-card">
      <a className="product-photo" href={`#/product/${product.id}`}>
        <ProductImage product={product} />
        <span className="photo-label">Handmade with love</span>
      </a>
      <div className="product-info">
        <span className="eyebrow">{product.cat}</span>
        <h3><a href={`#/product/${product.id}`}>{product.name}</a></h3>
        <p>{product.text}</p>
        <div className="product-bottom">
          <span className="price">{money(product.price)}</span>
          <button className="quick-add" onClick={() => add(product.id, product.color, 1, '')}>
            <ShoppingBag size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductGrid({ list, add }) {
  return (
    <div className="product-grid">
      {list.map(product => (
        <ProductCard key={product.id} product={product} add={add} />
      ))}
    </div>
  );
}

function Home({ add }) {
  const whatsappMessage =
    'Hello Bloom Pearls! I want to order a handmade gajra. Please help me match it with my dress colour.';

  return (
    <>
      <section className="hero hero-premium">

        <div className="hero-visual">
          <div className="hero-frame">
            <ProductImage product={products[0]} />
          </div>

          <div className="hero-stamp discount-stamp">
            <span>20%</span>
            <strong>OFF</strong>
            <small>SPECIAL OFFER</small>
          </div>

          <div className="hero-side-note">
            HANDMADE WITH LOVE · BLOOM PEARLS
          </div>
        </div>

        <div className="hero-copy">
         <span className="eyebrow">
  WEDDING SEASON SALE · BLOOM PEARLS
</span>

<h1>
  Complete Floral<br />
  <em>Jewellery Sets</em>
</h1>

          <p className="hero-description">
            Make your special moments more beautiful with our
            handmade floral gajras, thoughtfully created for
            Mehndi, Mayun, Haldi, Baraat and Nikah celebrations.
          </p>

          <div className="hero-colour-note">
            <Flower2 size={22} />
            <div>
              <strong>70+ beautiful colours</strong>
              <span>
                Send us your dress colour and we will match
                your gajra for FREE!
              </span>
            </div>
          </div>

          <div className="hero-benefits">

            <div className="hero-benefit">
              <Truck size={22} />
              <div>
                <strong>FREE DELIVERY</strong>
                <span>Orders above Rs. 2,000</span>
              </div>
            </div>

            <div className="hero-benefit">
              <Wallet size={22} />
              <div>
                <strong>EASY PAYMENT</strong>
                <span>Rs. 1,000 advance, balance COD</span>
              </div>
            </div>

            <div className="hero-benefit">
              <Zap size={22} />
              <div>
                <strong>EXPRESS DELIVERY</strong>
                <span>Available for Rs. 750</span>
              </div>
            </div>

          </div>

          <div className="hero-actions">
            <a
              className="button hero-shop-button"
              href="#featured-collection"
              onClick={e => {
                e.preventDefault();
                document.getElementById('featured-collection')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }}
            >
              SHOP THE COLLECTION <ArrowDown size={17} />
            </a>

            <a
              className="button button-outline hero-whatsapp-button"
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              ASK ON WHATSAPP
            </a>
          </div>

          <div className="hero-note">
            <Flower2 size={17} />
            Made by hand, made especially for you.
          </div>
        </div>

      </section>

      <section className="page-section">
        <SectionHeading eyebrow="EXPLORE OUR WORLD" title="Find your kind of bloom"
          description="Little details that make every occasion feel special." />
        <div className="category-grid">
          {collectionGroups.map(group => {
            const firstProduct = products.find(
              p => p.cat === group.title || p.collection === group.title
            ) || products[0];

            return (
              <a className="category-card"
                href={`#/collection/${group.slug}`}
                key={group.slug}>
                <ProductImage product={firstProduct} view={1} />
                <span>{group.title}</span>
                <ArrowRight size={17} />
              </a>
            );
          })}
        </div>
      </section>

      <section className="page-section soft-section" id="featured-collection">
        <SectionHeading eyebrow="LOVED BY YOU" title="Pieces to fall for"
          description="Thoughtful handmade pieces for everyday elegance and special celebrations." />
        <ProductGrid list={products.slice(0, 3)} add={add} />
        <div className="section-action">
          <a className="button" href="#/shop">
            Shop all pieces <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="editorial">
        <div className="editorial-image">
          <ProductImage product={products[4]} view={2} />
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">A BLOOM PEARLS STORY</span>
          <h2>Made slowly.<br /><em>Made with feeling.</em></h2>
          <p>Handmade jewellery carries a quiet kind of beauty. Each petal is placed and every pearl is threaded with care, so your piece feels personal from the very first moment.</p>
          <a className="button" href="#/about">
            Our story <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="page-section">
        <SectionHeading eyebrow="YOUR MOMENT, YOUR WAY" title="Made just for you"
          description="Choose your colours, tell us your occasion, and let us create something personal." />
        <div className="custom-banner">
          <Flower2 size={42} />
          <h2>Your colours. Your story. Your bloom.</h2>
          <p>From mehndi and weddings to little everyday celebrations, let's design something special together.</p>
          <a className="button" href="#/custom">
            Start a custom order <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="page-section soft-section">
        <SectionHeading eyebrow="THE LITTLE DETAILS" title="A glimpse of our work"
          description="Floral touches, pearl details and handmade moments." />
        <div className="gallery-grid">
          {products.map((p, i) => (
            <a href={`#/product/${p.id}`} key={p.id}>
              <ProductImage product={p} view={i % 2 ? 1 : 2} />
            </a>
          ))}
        </div>
      </section>

      <section className="quote-section">
        <Sparkles size={24} />
        <p>“The beauty of handmade is that no two pieces need to tell the same story.”</p>
        <span>BLOOM.PEARLS</span>
      </section>
    </>
  );
}

function Shop({ category, add }) {
  const filtered = category === undefined
    ? products
    : products.filter(p => p.cat === cats[Number(category)]);

  return (
    <section className="page-section inner-page">
      <SectionHeading eyebrow="THE BLOOM PEARLS COLLECTION"
        title={category === undefined ? 'Shop all pieces' : cats[Number(category)] || 'Our collection'}
        description="Handcrafted floral details to make your moments unforgettable." />
      <div className="filter-links">
        <a href="#/shop">All pieces</a>
        {cats.map((cat, i) => <a key={cat} href={`#/shop/${i}`}>{cat}</a>)}
      </div>
      <ProductGrid list={filtered} add={add} />
      {!filtered.length && <p className="empty">No products in this collection yet.</p>}
    </section>
  );
}

function ProductPage({ product, add }) {
  const [color, setColor] = useState(product.color);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [view, setView] = useState(0);

  return (
    <>
      <section className="product-detail">
        <div className="detail-gallery">
          <ProductImage product={product} color={color} view={view} />
          <div className="detail-thumbs">
            {[0, 1, 2].map(v => (
              <button key={v} onClick={() => setView(v)} aria-pressed={view === v}>
                <ProductImage product={product} color={color} view={v} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{product.cat}</span>
          <h1>{product.name}</h1>
          <p className="price detail-price">{money(product.price)}</p>
          <p>{product.text}</p>
          <div className="choice-block">
            <strong>Choose your colour: {color}</strong>
            <div className="swatch-list">
              {Object.entries(colors).map(([name, value]) => (
                <button key={name} title={name} aria-label={name}
                  aria-pressed={color === name}
                  className="swatch"
                  style={{ backgroundColor: value }}
                  onClick={() => setColor(name)} />
              ))}
            </div>
          </div>
          <label className="form-label">Customisation notes
            <textarea rows="3" value={note} onChange={e => setNote(e.target.value)}
              placeholder="Share your size, initials, date or special request..." />
          </label>
          <label className="form-label">Quantity
            <input type="number" min="1" max="50" value={qty}
              onChange={e => setQty(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} />
          </label>
          <div className="detail-actions">
            <button className="button" onClick={() => add(product.id, color, qty, note)}>Add to bag</button>
            <WhatsAppButton message={`Hello Bloom Pearls, I would like ${qty} x ${product.name} in ${color}. ${note}`} />
          </div>
          <p className="detail-note"><Heart size={15} /> Made with care, especially for you.</p>
        </div>
      </section>
      <section className="page-section">
        <SectionHeading title="You may also love" />
        <ProductGrid list={products.filter(p => p.id !== product.id).slice(0, 3)} add={add} />
      </section>
    </>
  );
}

function Story() {
  return (
    <section className="page-section inner-page story-page">
      <SectionHeading eyebrow="OUR LITTLE WORLD" title="Every little detail, made with love"
        description="A love for flowers, pearls and the beauty of thoughtful handmade things." />
      <div className="story-content">
        <ProductImage product={products[1]} view={2} />
        <div>
          <h2>Handmade beauty, <em>from the heart.</em></h2>
          <p>At Bloom Pearls, we believe the smallest details can make the most beautiful memories. Each piece is created with care, inspired by delicate flowers, timeless pearls and your own personal style.</p>
          <p>Whether you're getting ready for a wedding, celebrating a special day or simply adding a little beauty to everyday life, we'd love to make something just for you.</p>
          <a className="button" href="#/custom">Design your own</a>
        </div>
      </div>
    </section>
  );
}

function OrderForm({ custom = false }) {
  const [values, setValues] = useState({
    name: '', phone: '', occasion: '', color: '', message: ''
  });
  const [prepared, setPrepared] = useState(false);

  const update = (key, value) => {
    setValues(old => ({ ...old, [key]: value }));
    setPrepared(false);
  };

  const submit = e => {
    e.preventDefault();
    if (!values.name.trim() || !values.phone.trim() ||
      values.message.trim().length < 5 ||
      (custom && (!values.occasion || !values.color))) {
      alert('Please complete all required fields.');
      return;
    }
    setPrepared(true);
  };

  const message = `Hello Bloom Pearls!
Name: ${values.name}
Phone: ${values.phone}
${custom ? `Occasion: ${values.occasion}\nPreferred colour: ${values.color}\n` : ''}
Message: ${values.message}`;

  return (
    <form className="order-form" onSubmit={submit}>
      <label>Your name<input required value={values.name}
        onChange={e => update('name', e.target.value)} /></label>
      <label>Phone / WhatsApp<input required value={values.phone}
        onChange={e => update('phone', e.target.value)} /></label>
      {custom && <>
        <label>Occasion
          <select required value={values.occasion} onChange={e => update('occasion', e.target.value)}>
            <option value="">Choose an occasion</option>
            {['Mehndi', 'Nikah / Wedding', 'Eid', 'Birthday', 'Party', 'Everyday', 'Other'].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>
        <label>Preferred colour
          <select required value={values.color} onChange={e => update('color', e.target.value)}>
            <option value="">Choose a colour</option>
            {[...Object.keys(colors), 'Other'].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>
      </>}
      <label>{custom ? 'Describe your design' : 'Your message'}
        <textarea required minLength="5" rows="5" value={values.message}
          onChange={e => update('message', e.target.value)} />
      </label>
      <button className="button">Prepare message</button>
      {prepared && <WhatsAppButton message={message} label="Send message on WhatsApp" />}
    </form>
  );
}

function Cart({ cart, setCart }) {
  const items = cart.map(item => ({
    ...item, product: products.find(p => p.id === item.id)
  })).filter(item => item.product);

  const [checkout, setCheckout] = useState(false);
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });

  if (!items.length) {
    return (
      <section className="empty-cart">
        <ShoppingBag size={42} />
        <h1>Your bag is waiting to bloom</h1>
        <p>Discover something beautiful for your next special moment.</p>
        <a className="button" href="#/shop">Explore the collection</a>
      </section>
    );
  }

  const known = items.every(i => i.product.price != null);
  const total = known
    ? money(items.reduce((sum, i) => sum + i.product.price * i.qty, 0))
    : 'To be confirmed';

  const message = `Hello Bloom Pearls, my order:
${items.map(i => `${i.qty} x ${i.product.name} (${i.color}) ${i.note || ''}`).join('\n')}
Subtotal: ${total}
Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}`;

  return (
    <section className="cart-page">
      <div>
        <SectionHeading eyebrow="YOUR SELECTION" title={checkout ? 'Delivery details' : 'Your shopping bag'} />
        {!checkout ? items.map((item, index) => (
          <div className="cart-item" key={`${item.id}-${index}`}>
            <ProductImage product={item.product} color={item.color} />
            <div>
              <h3>{item.product.name}</h3>
              <p>{item.color} · {item.note}</p>
              <p className="price">{money(item.product.price)}</p>
              <div className="quantity-control">
                <button onClick={() => setCart(cart.map((x, i) =>
                  i === index ? { ...x, qty: Math.max(1, x.qty - 1) } : x
                ))}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => setCart(cart.map((x, i) =>
                  i === index ? { ...x, qty: x.qty + 1 } : x
                ))}>+</button>
                <button className="remove" onClick={() =>
                  setCart(cart.filter((_, i) => i !== index))}>Remove</button>
              </div>
            </div>
          </div>
        )) : (
          <form className="order-form" onSubmit={e => e.preventDefault()}>
            <label>Full name<input required value={customer.name}
              onChange={e => setCustomer({ ...customer, name: e.target.value })} /></label>
            <label>Phone number<input required value={customer.phone}
              onChange={e => setCustomer({ ...customer, phone: e.target.value })} /></label>
            <label>Delivery address<textarea required rows="3" value={customer.address}
              onChange={e => setCustomer({ ...customer, address: e.target.value })} /></label>
            <button type="button" className="text-button" onClick={() => setCheckout(false)}>Back to bag</button>
            <WhatsAppButton message={message} label="Send order on WhatsApp" />
          </form>
        )}
      </div>
      <aside className="cart-summary">
        <h3>Order summary</h3>
        <p>{items.length} product line(s)</p>
        <div className="summary-total"><span>Subtotal</span><strong>{total}</strong></div>
        <p>Delivery and final price are confirmed when your order is discussed with us.</p>
        {!checkout && <button className="button full-button" onClick={() => setCheckout(true)}>Continue to checkout</button>}
      </aside>
    </section>
  );
}

function Contact() {
  return (
    <section className="page-section inner-page">
      <SectionHeading
        eyebrow="WE ARE HERE FOR YOU"
        title="Get in touch"
        description="We'd love to help you find or create the perfect piece."
      />
      <div className="contact-grid">
        <div>
          <h2>Say hello.</h2>
          <p>We'd love to help you find or create the perfect piece.</p>
          <p>
            <Mail size={17} />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p>
            <Instagram size={17} />
            {SITE.instagram ? (
              <a href={SITE.instagram}>Instagram</a>
            ) : (
              'Instagram link coming soon'
            )}
          </p>
          <WhatsAppButton
            message="Hello Bloom Pearls, I have a question."
            label="Chat with us"
          />
        </div>
        <OrderForm />
      </div>

      <div className="faq-list">
        <SectionHeading title="A few little answers" />
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const collectionGroups = [
  {
    slug: 'artificial',
    title: 'Artificial Floral Jewellery',
    sections: [
      'All Artificial Floral Jewellery',
      'Budget-Friendly',
      'Premium Artificial Jewellery',
      'Long Bridal Kaleeras',
      'Artificial Gajras',
      'Artificial Earrings & Tikka',
      'Artificial Hair Accessories',
      'Artificial Garlands & Mallas'
    ]
  },
  {
    slug: 'fresh',
    title: 'Fresh Floral Jewellery',
    sections: [
      'Fresh Flower Jewellery Sets',
      'Fresh Flower Gajras',
      'Fresh Flower Earrings & Tikka',
      'Fresh Flower Hair Accessories'
    ]
  },
  {
    slug: 'wedding',
    title: 'Wedding Essentials',
    sections: [
      'All Wedding Essentials',
      'Nikah Pens',
      'Nikah Dupatta',
      'Wedding Favor & Bid Boxes',
      'Nikah Certificates & Booklets',
      'Doodh Pilai Glasses'
    ]
  }
];

function CollectionPage({ groupSlug, sectionIndex, add }) {
  const group = collectionGroups.find(g => g.slug === groupSlug);

  if (!group) return <Shop add={add} />;

  const selected = sectionIndex === undefined
    ? null
    : group.sections[Number(sectionIndex)];

  const filtered = selected
    ? selected.startsWith('All ')
      ? products.filter(p => p.cat === group.title || p.collection === group.title)
      : products.filter(p =>
          p.subcategory === selected &&
          (p.cat === group.title || p.collection === group.title)
        )
    : products.filter(p =>
        p.cat === group.title || p.collection === group.title
      );

  return (
    <section className="page-section inner-page">
      <SectionHeading
        eyebrow="EXPLORE BLOOM PEARLS"
        title={selected || group.title}
        description="Discover beautiful designs for your special moments."
      />

      <div className="collection-grid">
        {group.sections.map((section, index) => (
          <a
            className="collection-card"
            key={section}
            href={`#/collection/${group.slug}/${index}`}
          >
            <span>{section}</span>
            <span className="collection-arrow">→</span>
          </a>
        ))}
      </div>

      {selected && (
        <>
          <ProductGrid list={filtered} add={add} />
          {!filtered.length && (
            <p className="empty">
              New products coming soon in this collection.
            </p>
          )}
        </>
      )}
    </section>
  );
}

const navigation = [
  ['shop', 'Shop'],
  ['collection/artificial', 'Artificial Floral Jewellery'],
  ['collection/fresh', 'Fresh Floral Jewellery'],
  ['collection/wedding', 'Wedding Essentials'],
  ['contact', 'Contact']
];

function App() {
  const [hash, setHash] = useState(location.hash || '#/');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(loadCart);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onHash = () => {
      setHash(location.hash || '#/');
      setMenuOpen(false);
      setToast('');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    localStorage.setItem('bloom-cart', JSON.stringify(cart));
  }, [cart]);

  const parts = hash.replace(/^#\/?/, '').split('/');
  const page = parts[0] || '';
  const arg = parts[1];
  const sectionArg = parts[2];
  const product = page === 'product' ? products.find(p => p.id === arg) : null;

  useEffect(() => {
    document.title = `${product?.name || navigation.find(n => n[0] === page)?.[1] || 'Bloom Pearls'} | Bloom Pearls`;
  }, [hash, product, page]);

  const add = (id, color, qty, note) => {
    setCart(old => {
      const index = old.findIndex(i => i.id === id && i.color === color && i.note === note);
      if (index === -1) return [...old, { id, color, qty, note }];
      return old.map((i, k) => k === index ? { ...i, qty: i.qty + qty } : i);
    });
    setToast('Beautiful choice! Added to your bag.');
  };

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  let content;
  if (product) content = <ProductPage key={product.id} product={product} add={add} />;
  else if (page === 'collection')
    content = <CollectionPage
      groupSlug={arg}
      sectionIndex={sectionArg}
      add={add}
    />;
  else if (page === 'shop') content = <Shop category={arg} add={add} />;
  else if (page === 'collections') content = <Shop add={add} />;
  else if (page === 'about') content = <Story />;
  else if (page === 'custom') content = <section className="page-section inner-page"><SectionHeading eyebrow="MADE FOR YOUR MOMENT" title="Create something personal" description="Tell us your idea, colours and occasion." /><OrderForm custom /></section>;
  else if (page === 'contact') content = <Contact />;
  else if (page === 'cart') content = <Cart cart={cart} setCart={setCart} />;
  else content = <Home add={add} />;

  return (
    <>
      <div className="top-strip">
        <div className="offer-slider">
          <div className="offer-track">
            <div className="offer-line">✿ BIGGEST DISCOUNT EVER — FLAT 20% OFF ✿</div>
            <div className="offer-line">✿ FREE DELIVERY ON ORDERS ABOVE RS. 2,000 ✿</div>
            <div className="offer-line">✿ MAKE EVERY MOMENT SPECIAL — SHOP YOUR FAVOURITES ✿</div>
            <div className="offer-line">✿ HANDCRAFTED FLORAL BEAUTY — MADE JUST FOR YOU ✿</div>
            <div className="offer-line">✿ LIMITED-TIME OFFER — DON'T MISS OUT! ✿</div>
          </div>
        </div>
      </div>

      <header className="site-header">
        <a className="brand-logo" href="#/">
          <img src={logoSmall} alt="Bloom Pearls" />
          <span>Bloom<small>PEARLS & FLORALS</small></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {navigation.map(([url, label]) => (
            <a key={label} href={`#/${url}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>

        <a className="header-bag" href="#/cart" aria-label={`Shopping bag with ${count} items`}>
          <ShoppingBag size={20} /><span>{count}</span>
        </a>
      </header>

      <main key={hash}>{content}</main>

      <a
        href={`https://wa.me/${SITE.whatsapp}`}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={25} />
        <span>WhatsApp</span>
      </a>

      {toast && (
        <div className="toast">
          {toast}<a href="#/cart">View bag</a>
          <button onClick={() => setToast('')} aria-label="Close">×</button>
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={logo} alt="Bloom Pearls" />
            <h2>Bloom Pearls</h2>
            <p>Handcrafted floral jewellery, made with love and a little bit of magic.</p>
          </div>
          <div><h3>Explore</h3>{navigation.map(([url, label]) => <a key={label} href={`#/${url}`}>{label}</a>)}</div>
          <div><h3>Collections</h3>{cats.slice(0, 4).map((cat, i) => <a key={cat} href={`#/shop/${i}`}>{cat}</a>)}</div>
          <div><h3>Get in touch</h3><a href={`mailto:${SITE.email}`}>{SITE.email}</a>{SITE.instagram && <a href={SITE.instagram}>Instagram</a>}<p>Made with care, just for you.</p></div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Bloom Pearls. All rights reserved.</div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
