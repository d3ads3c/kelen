"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "../../products";

export default function ProductDetails({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  return (
    <main className="product-page">
      <motion.div
        className="announcement"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        Complimentary shipping on every frame <span>—</span> made to be kept
      </motion.div>
      <motion.header
        className="site-header product-page-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <motion.div whileHover={{ x: -3 }}>
          <Link className="back-link" href="/shop">← All frames</Link>
        </motion.div>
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
        <motion.div whileHover={{ y: -2 }}>
          <Link className="about-link" href="/guarantee">Guarantee</Link>
        </motion.div>
      </motion.header>

      <motion.div
        className="product-breadcrumb"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
      >
        <Link href="/">Home</Link><span>/</span><Link href="/shop">Frames</Link><span>/</span>{product.name}
      </motion.div>

      <section className="product-detail-layout">
        <motion.div
          className={`product-detail-gallery ${product.tone}`}
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <div className="product-detail-main-image">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="product-detail-image-layer"
                key={product.images[activeImage]}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.name} — view ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 700px) 100vw, 58vw"
                />
              </motion.div>
            </AnimatePresence>
            <span className="product-number">K / {product.id}</span>
          </div>
          <div className="product-detail-thumbnails" aria-label="More views">
            {product.images.map((image, index) => (
              <motion.button
                className={`product-thumbnail${activeImage === index ? " active" : ""}`}
                key={image}
                onClick={() => setActiveImage(index)}
                aria-label={`View ${product.name}, image ${index + 1}`}
                aria-pressed={activeImage === index}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.94 }}
              >
                <Image src={image} alt="" fill sizes="100px" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="product-detail-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow"><span /> {product.category} collection</p>
          <p className="product-detail-code">KELEN / {product.id}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-type">{product.type}</p>
          <p className="product-detail-description">{product.description}</p>
          <motion.button
            className={`button product-detail-button${added ? " is-added" : ""}`}
            onClick={() => setAdded((current) => !current)}
            aria-live="polite"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            {added ? "Added to your bag" : "Add to bag"}
            <span aria-hidden="true">{added ? "✓" : "↗"}</span>
          </motion.button>
          <p className="product-shipping-note">Complimentary shipping · Thoughtfully made</p>

          <motion.div
            className="product-detail-specs"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h2>Made to be kept</h2>
            {product.details.map((detail) => (
              <p key={detail}><span aria-hidden="true">+</span>{detail}</p>
            ))}
          </motion.div>
          <Link className="text-link product-back-collection" href="/shop">
            Back to all frames <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </section>
      <motion.footer
        className="site-footer product-page-footer"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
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
          <Link href="/guarantee">Guarantee</Link>
          <Link href="/shop">Back to the good stuff ↑</Link>
        </div>
      </motion.footer>
    </main>
  );
}
