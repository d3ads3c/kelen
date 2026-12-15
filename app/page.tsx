"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { products } from "./products";

const filters = ["All frames", "Sun", "Optical"] as const;
type Filter = (typeof filters)[number];

const values = [
  {
    number: "01",
    title: "Considered forms",
    description:
      "Clean lines and considered proportions, in sculpted acetate and lightweight metal.",
  },
  {
    number: "02",
    title: "Comfort, built in",
    description:
      "Balanced shapes for everyday wear, with adjustable nose pads and comfort-fit temples on select frames.",
  },
  {
    number: "03",
    title: "A little reassurance",
    description:
      "Complimentary shipping on every frame, plus a straightforward place to look up your guarantee.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 8h10m-4-4 4 4-4 4" />
    </svg>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<Filter>("All frames");
  const [bagCount, setBagCount] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const glassesScale = useTransform(
    heroProgress,
    [0, 0.72, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 1.08, 1.15],
  );
  const glassesY = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -28],
  );
  const glassesRotate = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -3],
  );
  const copyOpacity = useTransform(
    heroProgress,
    [0, 0.42, 0.76, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [1, 0.82, 0, 0],
  );
  const copyY = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -48],
  );
  const detailsOpacity = useTransform(
    heroProgress,
    [0, 0.5, 0.82, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [1, 1, 0, 0],
  );

  const visibleProducts =
    activeFilter === "All frames"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
      <main>
        {/* <motion.div
          className="announcement"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          Complimentary shipping on every frame <span>—</span> made to be kept
        </motion.div> */}

        <motion.header
          className="site-header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <button
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`}>
            <Link href="/shop" onClick={() => setMenuOpen(false)}>
              Shop frames
            </Link>
            <motion.a href="#our-way" onClick={() => setMenuOpen(false)} whileHover={{ y: -2 }}>
              Our way
            </motion.a>
            <Link href="/guarantee" onClick={() => setMenuOpen(false)}>
              Guarantee
            </Link>
          </nav>
          <Link className="wordmark" href="/" aria-label="Kelen Eyewear home">
            <Image
              className="wordmark-logo"
              src="/img/logo/main-logo.png"
              alt=""
              width={1302}
              height={256}
              sizes="132px"
            />
          </Link>
          <div className="header-actions">
            <Link className="about-link" href="/guarantee">
              Guarantee
            </Link>
            <a className="about-link" href="#our-way">
              About Kelen
            </a>
            <a className="bag-link" href="#collection" aria-label={`Shopping bag, ${bagCount} items`}>
              Bag <span>{String(bagCount).padStart(2, "0")}</span>
            </a>
          </div>
        </motion.header>

        <section className="hero" ref={heroRef} aria-labelledby="hero-title">
          <div className="hero-stage">
            <div className="hero-grain" />
            <motion.div
              className="hero-topline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.45 }}
            >
              <motion.div className="hero-topline-content" style={{ opacity: detailsOpacity }}>
                <span>Independent eyewear</span>
                <span>Designed for your everyday</span>
              </motion.div>
            </motion.div>
            <motion.div className="hero-copy" style={{ opacity: copyOpacity, y: copyY }}>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <p className="eyebrow"><span /> The everyday, in a new light</p>
                <h1 id="hero-title">
                  See things
                  <br />
                  <em>differently.</em>
                </h1>
                <p className="hero-description">
                  Considered frames for wherever
                  <br className="desktop-break" /> the day takes you.
                </p>
                <motion.a
                  className="button button-dark hero-cta"
                  href="#collection"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore the collection <ArrowIcon />
                </motion.a>
              </motion.div>
            </motion.div>
            <motion.div
              className="hero-image-wrap"
              style={{ scale: glassesScale, y: glassesY, rotate: glassesRotate }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.15, delay: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Image
                src={products[1].image}
                alt="Forma 02 gold-frame sunglasses with dark lenses"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 100vh"
                className="hero-product-image"
              />
            </motion.div>
            <motion.div
              className="hero-product-note"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.8 }}
            >
              <motion.div className="hero-product-note-content" style={{ opacity: detailsOpacity }}>
                <span className="note-line" />
                <span>Forma 02</span>
                <span>Made for the long way home</span>
              </motion.div>
            </motion.div>
            <motion.a
              className="scroll-cue"
              href="#collection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <motion.span style={{ opacity: detailsOpacity }}>Scroll to discover</motion.span>
              <motion.span className="scroll-cue-line" style={{ opacity: detailsOpacity }} />
            </motion.a>
            <motion.span
              className="hero-index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <motion.span style={{ opacity: detailsOpacity }}>01 / 04</motion.span>
            </motion.span>
          </div>
        </section>

        <section className="intro-band" aria-label="Our philosophy">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.65 }}
          >
            Good design doesn’t ask for attention.
            <br />
            <em>It earns a second look.</em>
          </motion.p>
          <motion.span
            className="intro-mark"
            aria-hidden="true"
            initial={{ opacity: 0, rotate: -12 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            K.
          </motion.span>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-heading">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="eyebrow"><span /> The considered collection</p>
              <h2>Find your <em>frame.</em></h2>
            </motion.div>
            <motion.p
              className="section-caption"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              A few good things, made to go
              <br /> everywhere with you.
            </motion.p>
          </div>

          <LayoutGroup>
            <div className="filter-list" role="group" aria-label="Filter frames">
              {filters.map((filter) => (
                <motion.button
                  className={`filter-button${activeFilter === filter ? " active" : ""}`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  whileTap={{ scale: 0.96 }}
                >
                  {filter}
                  {activeFilter === filter && (
                    <motion.span
                      className="filter-indicator"
                      layoutId="filter-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </LayoutGroup>

          <motion.div layout className="product-grid">
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product, index) => {
                const isSaved = saved.includes(product.id);
                return (
                  <motion.article
                    className="product-card"
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.07,
                      layout: { type: "spring", stiffness: 330, damping: 32 },
                    }}
                  >
                    <div className={`product-image ${product.tone}`}>
                      <Link
                        className="product-image-link"
                        href={`/products/${product.id}`}
                        aria-label={`View ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt={`${product.name} ${product.type.toLowerCase()} eyewear`}
                          fill
                          sizes="(max-width: 700px) 92vw, (max-width: 1050px) 45vw, 24vw"
                        />
                      </Link>
                      <motion.button
                        className={`save-button${isSaved ? " is-saved" : ""}`}
                        aria-label={isSaved ? `Remove ${product.name} from saved frames` : `Save ${product.name}`}
                        aria-pressed={isSaved}
                        onClick={() =>
                          setSaved((current) =>
                            isSaved
                              ? current.filter((id) => id !== product.id)
                              : [...current, product.id],
                          )
                        }
                        whileTap={{ scale: 0.88 }}
                      >
                        <svg viewBox="0 0 20 20" fill={isSaved ? "currentColor" : "none"} aria-hidden="true">
                          <path d="M10 17s-6.5-3.8-6.5-8.3A3.7 3.7 0 0 1 10 6.8a3.7 3.7 0 0 1 6.5 1.9C16.5 13.2 10 17 10 17Z" />
                        </svg>
                      </motion.button>
                      <motion.button
                        className="quick-add"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setBagCount((count) => count + 1)}
                      >
                        Add to bag <ArrowIcon diagonal />
                      </motion.button>
                      <span className="product-number">K / {product.id}</span>
                    </div>
                    <div className="product-meta">
                      <div>
                        <Link className="product-title-link" href={`/products/${product.id}`}>
                          <h3>{product.name}</h3>
                        </Link>
                        <p>{product.type}</p>
                      </div>
                      <Link className="product-view-link" href={`/products/${product.id}`}>
                        Discover <ArrowIcon diagonal />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
          <a href="#our-way" className="text-link collection-link">
            A little more about our frames <ArrowIcon />
          </a>
        </section>

        <section className="story-section" id="our-way">
          <motion.div
            className="story-image"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Image
              src={products[2].image}
              alt="A closer look at the sculpted acetate Sol 03 frame"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
            <motion.span
              className="story-image-label"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
            >
              A study in shape · 002
            </motion.span>
          </motion.div>
          <motion.div
            className="story-copy"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p className="eyebrow"><span /> A little less, a lot better</p>
            <h2>Well made.<br /><em>Well worn.</em></h2>
            <p className="story-description">
              We believe the best things become part of your story. So we make
              frames with thoughtful proportions, honest materials, and the
              kind of comfort you forget you’re wearing.
            </p>
            <a className="text-link" href="#newsletter">
              Get to know Kelen <ArrowIcon />
            </a>
            <span className="story-side-note">Designed with intention<br />Worn on repeat</span>
          </motion.div>
        </section>

        <motion.section
          className="values-section"
          id="details"
          aria-labelledby="values-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div
            className="values-intro"
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.55 }}
          >
            <p className="eyebrow"><span /> The Kelen standard</p>
            <h2 id="values-title">The little things<br /><em>make the frame.</em></h2>
            <p className="values-description">
              Thoughtful design lives in the details you notice—and the comfort
              you don’t have to think about.
            </p>
            <Link className="text-link values-link" href="/guarantee">
              Explore our guarantee <ArrowIcon />
            </Link>
          </motion.div>
          <div className="values-list">
            {values.map((value) => (
              <motion.article
                className="values-card"
                key={value.number}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5 }}
              >
                <span className="values-number">{value.number}</span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
                <span className="values-mark" aria-hidden="true">↗</span>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="guarantee-banner-section"
          aria-labelledby="guarantee-banner-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="guarantee-banner">
            <div className="guarantee-banner-copy">
              <p className="eyebrow"><span /> Aftercare, made easy</p>
              <h2 id="guarantee-banner-title">A little peace of mind.</h2>
              <p>
                Already own a Kelen frame? Find its guarantee details with a
                quick serial-number lookup.
              </p>
            </div>
            <Link className="guarantee-banner-link" href="/guarantee">
              Look up your guarantee <ArrowIcon diagonal />
            </Link>
            <span className="guarantee-banner-mark" aria-hidden="true">K.</span>
          </div>
        </motion.section>

        <motion.section
          className="closing-note"
          id="newsletter"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.span
            className="closing-star"
            aria-hidden="true"
            variants={{ hidden: { opacity: 0, scale: 0.6 }, visible: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.4 }}
          >
            ✳
          </motion.span>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.5 }}
          >
            Good days look good on you.
          </motion.p>
          <motion.a
            className="button button-outline"
            href="#collection"
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            Find your frame <ArrowIcon />
          </motion.a>
        </motion.section>

        <motion.footer
          className="site-footer"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <Link className="wordmark footer-wordmark" href="/" aria-label="Kelen Eyewear home">
            <Image
              className="wordmark-logo"
              src="/img/logo/main-logo.png"
              alt=""
              width={1302}
              height={256}
              sizes="110px"
            />
          </Link>
          <p>Independent by nature. Kelen by design.</p>
          <div className="footer-bottom">
            <span>© Kelen Eyewear 2025</span>
            <a href="#our-way">Made with intention</a>
            <Link href="/guarantee">Guarantee</Link>
          </div>
        </motion.footer>
      </main>
  );
}
