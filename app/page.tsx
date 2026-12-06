"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
} from "motion/react";

const products = [
  {
    id: "01985",
    name: "Sol 01",
    type: "Sculpted acetate",
    price: "$185",
    category: "Sun",
    image: "/img/products/kelen%2001985/1.png",
    tone: "sand",
  },
  {
    id: "01992",
    name: "Forma 02",
    type: "Brushed gold · polarized",
    price: "$210",
    category: "Sun",
    image: "/img/products/kelen%2001992/1.png",
    tone: "stone",
  },
  {
    id: "02002",
    name: "Sol 03",
    type: "Sculpted acetate",
    price: "$185",
    category: "Sun",
    image: "/img/products/kelen%2002002/1.png",
    tone: "moss",
  },
  {
    id: "58035",
    name: "Forma 04",
    type: "Optical · stainless steel",
    price: "$195",
    category: "Optical",
    image: "/img/products/kelen%2058035/1.png",
    tone: "rose",
  },
];

const filters = ["All frames", "Sun", "Optical"] as const;
type Filter = (typeof filters)[number];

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
  const [activeFilter, setActiveFilter] = useState<Filter>("All frames");
  const [bagCount, setBagCount] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts =
    activeFilter === "All frames"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <div className="announcement">
          Complimentary shipping on every frame <span>—</span> made to be kept
        </div>

        <header className="site-header">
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
            <a href="#collection" onClick={() => setMenuOpen(false)}>
              Shop frames
            </a>
            <a href="#our-way" onClick={() => setMenuOpen(false)}>
              Our way
            </a>
          </nav>
          <a className="wordmark" href="#" aria-label="Kelen Eyewear home">
            KELEN<span>®</span>
          </a>
          <div className="header-actions">
            <a className="about-link" href="#our-way">
              About Kelen
            </a>
            <a className="bag-link" href="#collection" aria-label={`Shopping bag, ${bagCount} items`}>
              Bag <span>{String(bagCount).padStart(2, "0")}</span>
            </a>
          </div>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grain" />
          <div className="hero-topline">
            <span>Independent eyewear</span>
            <span>Designed for your everyday</span>
          </div>
          <motion.div
            className="hero-copy"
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
            <a className="button button-dark hero-cta" href="#collection">
              Explore the collection <ArrowIcon />
            </a>
          </motion.div>
          <motion.div
            className="hero-image-wrap"
            initial={{ opacity: 0, y: 70, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.15, delay: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Image
              src="/img/products/kelen%2001992/1.png"
              alt="Forma 02 gold-frame sunglasses with dark lenses"
              fill
              priority
              sizes="(max-width: 700px) 118vw, 88vw"
              className="hero-product-image"
            />
          </motion.div>
          <div className="hero-product-note">
            <span className="note-line" />
            <span>Forma 02</span>
            <span>Made for the long way home</span>
          </div>
          <a className="scroll-cue" href="#collection">
            <span>Scroll to discover</span>
            <span className="scroll-cue-line" />
          </a>
          <span className="hero-index">01 / 04</span>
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
          <span className="intro-mark" aria-hidden="true">K.</span>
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
            <p className="section-caption">
              A few good things, made to go
              <br /> everywhere with you.
            </p>
          </div>

          <LayoutGroup>
            <div className="filter-list" role="group" aria-label="Filter frames">
              {filters.map((filter) => (
                <button
                  className={`filter-button${activeFilter === filter ? " active" : ""}`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                  {activeFilter === filter && (
                    <motion.span
                      className="filter-indicator"
                      layoutId="filter-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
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
                    transition={{
                      duration: 0.42,
                      delay: index * 0.07,
                      layout: { type: "spring", stiffness: 330, damping: 32 },
                    }}
                  >
                    <div className={`product-image ${product.tone}`}>
                      <Image
                        src={product.image}
                        alt={`${product.name} ${product.type.toLowerCase()} eyewear`}
                        fill
                        sizes="(max-width: 700px) 92vw, (max-width: 1050px) 45vw, 24vw"
                      />
                      <button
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
                      >
                        <svg viewBox="0 0 20 20" fill={isSaved ? "currentColor" : "none"} aria-hidden="true">
                          <path d="M10 17s-6.5-3.8-6.5-8.3A3.7 3.7 0 0 1 10 6.8a3.7 3.7 0 0 1 6.5 1.9C16.5 13.2 10 17 10 17Z" />
                        </svg>
                      </button>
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
                        <h3>{product.name}</h3>
                        <p>{product.type}</p>
                      </div>
                      <span>{product.price}</span>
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
          <div className="story-image">
            <Image
              src="/img/products/kelen%2002002/1.png"
              alt="A closer look at the sculpted acetate Sol 03 frame"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
            <span className="story-image-label">A study in shape · 002</span>
          </div>
          <motion.div
            className="story-copy"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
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

        <section className="closing-note" id="newsletter">
          <span className="closing-star" aria-hidden="true">✳</span>
          <p>Good days look good on you.</p>
          <a className="button button-outline" href="#collection">
            Find your frame <ArrowIcon />
          </a>
        </section>

        <footer className="site-footer">
          <a className="wordmark footer-wordmark" href="#" aria-label="Kelen Eyewear home">
            KELEN<span>®</span>
          </a>
          <p>Independent by nature. Kelen by design.</p>
          <div className="footer-bottom">
            <span>© Kelen Eyewear 2025</span>
            <a href="#our-way">Made with intention</a>
            <a href="#collection">Back to the good stuff ↑</a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
