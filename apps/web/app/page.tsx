import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "গরুর খামারি",
    description: "পশুর হিসাব, দুধ উৎপাদন ও স্বাস্থ্যের যত্ন একসাথে।",
    logo: "/assets/logos/goru-logo.png",
    tone: "cream",
  },
  {
    name: "পোল্ট্রি খামারি",
    description: "ব্যাচ, খাদ্য, ডিম উৎপাদন ও টিকার সময়সূচি দেখুন।",
    logo: "/assets/logos/murgi-logo.png",
    tone: "cream",
  },
  {
    name: "ফসল চাষি",
    description: "জমি, মৌসুম, রোগ, সেচ ও ফসলের প্রতিটি ধাপে লক্ষ্য রাখুন।",
    logo: "/assets/logos/fosol-logo.png",
    tone: "green",
  },
  {
    name: "ক্রেতা ও সুপারমার্কেট",
    description: "সরাসরি কৃষকের কাছ থেকে তাজা পণ্য সংগ্রহ করুন।",
    logo: "/assets/logos/kreta-logo.png",
    tone: "cream",
  },
  {
    name: "প্রাণী চিকিৎসক",
    description: "নিকটস্থ প্রাণী চিকিৎসকের খোঁজ করুন।",
    logo: "/assets/logos/prani-chikitshok-logo.png",
    tone: "green",
  },
  {
    name: "কৃষিবিদ",
    description: "কৃষি বিষয়ে বিশেষজ্ঞের পরামর্শ ও সহায়তা নিন।",
    logo: "/assets/logos/krishibid-logo.png",
    tone: "cream",
  },
];

const steps = [
  {
    number: "১",
    title: "আপনার পরিচয় বেছে নিন",
    description: "খামারি, চাষি বা ক্রেতা হিসেবে যুক্ত হোন।",
  },
  {
    number: "২",
    title: "আপনার কাজ গুছিয়ে নিন",
    description: "খামার, জমি অথবা প্রয়োজনের তথ্য যোগ করুন।",
  },
  {
    number: "৩",
    title: "এগিয়ে যান নিশ্চিন্তে",
    description: "বিশেষজ্ঞের সহায়তা নিন, কিনুন ও বিক্রি করুন।",
  },
];

const products = [
  {
    name: "তাজা মৌসুমি সবজি",
    detail: "বগুড়া • সরাসরি চাষির কাছ থেকে",
    price: "৳ ৬০ / কেজি",
    image: "/assets/images/taja_mousumi_sobji.png",
    alt: "তাজা মৌসুমি সবজি",
  },
  {
    name: "খাঁটি গরুর দুধ",
    detail: "সাভার • আজ সকালের সংগ্রহ",
    price: "৳ ৮০ / লিটার",
    image: "/assets/images/khati_gorur_dudh.png",
    alt: "খাঁটি গরুর দুধ",
  },
  {
    name: "খামারের তাজা ডিম",
    detail: "গাজীপুর • স্থানীয় পোলট্রি খামার",
    price: "৳ ৪৮ / হালি",
    image: "/assets/images/taja_dim.png",
    alt: "খামারের তাজা ডিম",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="খামারীকা হোম">
            <Image
              src="/assets/logos/fosol-logo.png"
              alt=""
              width={30}
              height={30}
              className="brand-logo"
            />
            <span>খামারীকা</span>
          </Link>

          <nav className="main-nav" aria-label="প্রধান নেভিগেশন">
            <Link href="/">হোম</Link>
            <Link href="#categories">আমাদের সেবা</Link>
            <Link href="#marketplace">কৃষকের বাজার</Link>
            <Link href="#categories">ওষুধ ও সার</Link>
            <Link href="#steps">বিশেষজ্ঞ</Link>
          </nav>

          <Link href="/login" className="header-login">
            লগইন →
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">কৃষি ও খামার ব্যবস্থাপনায় আপনার সঙ্গী</span>
            <h1>
              আপনার কৃষি,
              <br />
              আপনার নিয়ন্ত্রণে।
            </h1>
            <p className="hero-description">
              খামারের যত্ন থেকে ফসলের সঠিক দাম—গরু, পোল্ট্রি ও
              ফসল ব্যবস্থাপনা এবং বেচাকেনার সব সমাধান এখন এক ঠিকানায়।
            </p>
            <div className="hero-actions">
              <Link href="/signup" className="button button-primary">
                বিনামূল্যে যুক্ত হোন →
              </Link>
              <Link href="#categories" className="button button-plain">
                সেবাগুলো দেখুন
              </Link>
            </div>
            <p className="hero-highlights">
              খামার ব্যবস্থাপনা <span>•</span> বিশেষজ্ঞ সহায়তা <span>•</span> সরাসরি কেনাবেচা
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <Image
                src="/assets/images/hompage_krishok.png"
                alt="সবুজ ফসলের মাঠে একজন কৃষক"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 50vw"
                className="hero-image"
              />
            </div>
            <div className="hero-note">
              <span className="hero-note-icon">♧</span>
              <span>
                <strong>কৃষকের পাশে, প্রতিদিন</strong>
                <small>স্মার্ট কৃষির নতুন সম্ভাবনা</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="categories section" id="categories">
        <div className="container">
          <div className="section-intro">
            <h2>আপনার জন্য তৈরি</h2>
            <p>আপনি যেভাবেই কৃষির সঙ্গে যুক্ত থাকুন, পাশে আছে খামারীকা</p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <article
                className={`category-card ${category.tone}`}
                key={category.name}
              >
                <div className="category-icon">
                  <Image
                    src={category.logo}
                    alt=""
                    width={34}
                    height={34}
                    className="category-logo"
                  />
                </div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <Link href="/signup" className="card-link">
                  বিস্তারিত দেখুন →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="steps-section section" id="steps">
        <div className="container">
          <h2>শুরু হোক সহজ তিন ধাপে</h2>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-item" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="marketplace section" id="marketplace">
        <div className="container">
          <div className="marketplace-heading">
            <div>
              <h2>খামার থেকে, আপনার হাতে</h2>
              <p>মাঝখানে নয়, সম্পর্ক হোক সরাসরি।</p>
            </div>
            <Link href="/signup" className="all-products">
              সব পণ্য দেখুন →
            </Link>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-photo">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.detail}</p>
                  <div className="product-price-row">
                    <strong>{product.price}</strong>
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="join-banner">
        <div className="container join-inner">
          <div>
            <h2>কৃষির আগামী গড়ি, একসাথে।</h2>
            <p>আপনার পরিশ্রমের পাশে থাকুক সঠিক প্রযুক্তি ও নির্ভরযোগ্য সহায়তা।</p>
          </div>
          <Link href="/signup" className="button join-button">
            আজই যুক্ত হোন →
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand-column">
            <Link href="/" className="footer-brand">খামারীকা</Link>
            <p>সুস্থ খামার। সমৃদ্ধ ফসল। ন্যায্য বাজার।</p>
            <small>© ২০২৭ খামারীকা। সর্বস্বত্ব সংরক্ষিত।</small>
          </div>

          <div>
            <h3>প্ল্যাটফর্ম</h3>
            <Link href="#categories">খামার ব্যবস্থাপনা</Link>
            <Link href="#marketplace">কৃষকের বাজার</Link>
          </div>

          <div>
            <h3>সহায়তা</h3>
            <Link href="#steps">বিশেষজ্ঞ খুঁজুন</Link>
            <Link href="#steps">যোগাযোগ করুন</Link>
          </div>

          <div>
            <h3>আপনার নিরাপত্তা</h3>
            <Link href="#">গোপনীয়তা নীতি</Link>
            <Link href="#">ব্যবহারের শর্ত</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
