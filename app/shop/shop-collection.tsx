"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
} from "motion/react";
import { products } from "../products";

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

export default function ShopCollection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All frames");
  const [bagCount, setBagCount] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);

  const visibleProducts =
    activeFilter === "All frames"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <main className="shop-page">
      <div className="announcement">
        Complimentary shipping on every frame <span>—</span> made to be kept
      </div>
      <motion.header
        className="site-header shop-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link className="back-link" href="/">← Home</Link>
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
          <Link className="about-link" href="/guarantee">Guarantee</Link>
          <a
            className="bag-link"
            href="#frame-grid"
            aria-label={`Shopping bag, ${bagCount} items`}
          >
            Bag <span>{String(bagCount).padStart(2, "0")}</span>
          </a>
        </div>
      </motion.header>

      <section className="shop-content" id="frame-grid" aria-labelledby="shop-title">
        <motion.div
          className="shop-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div>
            <p className="eyebrow"><span /> The complete collection</p>
            <h1 id="shop-title">Find your <em>frame.</em></h1>
          </div>
          <p>
            Thoughtful shapes for bright days, slow mornings, and everything
            in between.
          </p>
        </motion.div>

        <div className="shop-controls">
          <p className="shop-result-count" aria-live="polite">
            {visibleProducts.length} {visibleProducts.length === 1 ? "frame" : "frames"}
          </p>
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
                      layoutId="shop-filter-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="product-grid shop-product-grid">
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
                    duration: 0.4,
                    delay: index * 0.06,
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
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from saved frames`
                          : `Save ${product.name}`
                      }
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
                      <svg
                        viewBox="0 0 20 20"
                        fill={isSaved ? "currentColor" : "none"}
                        aria-hidden="true"
                      >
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
                      <Link
                        className="product-title-link"
                        href={`/products/${product.id}`}
                      >
                        <h2>{product.name}</h2>
                      </Link>
                      <p>{product.type}</p>
                    </div>
                    <Link
                      className="product-view-link"
                      href={`/products/${product.id}`}
                    >
                      Discover <ArrowIcon diagonal />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      <footer className="site-footer shop-footer">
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
          <Link href="/guarantee">Guarantee</Link>
          <Link href="/">Back to home</Link>
        </div>
      </footer>
    </main>
  );
}
