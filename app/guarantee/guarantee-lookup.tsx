"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { products, type Product } from "../products";

type GuaranteeRecord = {
  productionDate: string;
  coverageThrough: string;
  productionBatch: string;
  status: "Sample active" | "Sample expired";
};

const guaranteeRecords: Record<string, GuaranteeRecord> = {
  "01985": {
    productionDate: "2025-03-18",
    coverageThrough: "2027-03-18",
    productionBatch: "KL-SOL-2503",
    status: "Sample active",
  },
  "01992": {
    productionDate: "2024-06-02",
    coverageThrough: "2026-06-02",
    productionBatch: "KL-FOR-2406",
    status: "Sample expired",
  },
  "02002": {
    productionDate: "2026-01-11",
    coverageThrough: "2028-01-11",
    productionBatch: "KL-SOL-2601",
    status: "Sample active",
  },
  "58035": {
    productionDate: "2025-09-24",
    coverageThrough: "2027-09-24",
    productionBatch: "KL-FOR-2509",
    status: "Sample active",
  },
};

export default function GuaranteeLookup() {
  const [serial, setSerial] = useState("");
  const [result, setResult] = useState<Product | null>(null);
  const [searched, setSearched] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedSerial = serial.trim().toUpperCase();
    const matchingProduct =
      products.find((product) => product.id.toUpperCase() === normalizedSerial) ??
      null;

    setResult(matchingProduct);
    setSearched(true);
  }

  return (
    <main className="guarantee-page">
      <div className="announcement">
        Complimentary shipping on every frame <span>—</span> made to be kept
      </div>
      <header className="site-header guarantee-header">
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
        <Link className="about-link guarantee-home-link" href="/shop">
          Shop frames
        </Link>
      </header>

      <section className="guarantee-content" aria-labelledby="guarantee-title">
        <div className="guarantee-intro">
          <p className="eyebrow"><span /> Here for the long run</p>
          <h1 id="guarantee-title">A little peace<br /><em>of mind.</em></h1>
          <p className="guarantee-description">
            Enter the serial number on your frame to find its Kelen product
            details.
          </p>
        </div>

        <div className="guarantee-lookup-card">
          <form className="guarantee-form" onSubmit={handleSubmit}>
            <label htmlFor="guarantee-serial">Product serial number</label>
            <div className="guarantee-input-row">
              <input
                autoComplete="off"
                id="guarantee-serial"
                inputMode="text"
                maxLength={32}
                onChange={(event) => {
                  setSerial(event.target.value);
                  setSearched(false);
                }}
                placeholder="e.g. 01985"
                required
                type="text"
                value={serial}
              />
              <button className="button guarantee-submit" type="submit">
                Find my product <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="guarantee-hint">
              For this catalog demo, try a product code such as 01985.
            </p>
          </form>

          {searched && (
            <div
              aria-live="polite"
              className={`guarantee-result${result ? " is-found" : " is-missing"}`}
              role="status"
            >
              {result ? (
                <ProductResult
                  guarantee={guaranteeRecords[result.id]}
                  product={result}
                />
              ) : (
                <>
                  <span className="guarantee-result-mark" aria-hidden="true">!</span>
                  <div>
                    <h2>We couldn’t find that serial number.</h2>
                    <p>
                      Check the number and try again. You can also browse our
                      current frames below.
                    </p>
                    <Link className="text-link" href="/shop">
                      Browse frames <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="guarantee-note">
          <span className="guarantee-note-mark" aria-hidden="true">K.</span>
          <div>
            <h2>Need a hand?</h2>
            <p>
              This lookup shows product information from our current collection.
              For purchase or guarantee coverage questions, please contact the
              retailer you purchased from.
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer guarantee-footer">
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
          <Link href="/shop">Shop frames</Link>
          <Link href="/">Back to home ↑</Link>
        </div>
      </footer>
    </main>
  );
}

function ProductResult({
  product,
  guarantee,
}: {
  product: Product;
  guarantee: GuaranteeRecord | undefined;
}) {
  return (
    <>
      <span className="guarantee-result-mark" aria-hidden="true">✓</span>
      <div className="guarantee-product-result">
        <p className="guarantee-result-label">Matching product record</p>
        <p className="guarantee-demo-disclaimer">
          Demo guarantee details — sample data only; this does not verify actual coverage.
        </p>
        <div className="guarantee-product-info">
          <div className={`guarantee-product-image ${product.tone}`}>
            <Image
              alt={`${product.name} eyewear`}
              fill
              sizes="(max-width: 600px) 100vw, 140px"
              src={product.image}
            />
          </div>
          <div>
            <p className="guarantee-product-code">KELEN / {product.id}</p>
            <h2>{product.name}</h2>
            <p className="guarantee-product-type">{product.type}</p>
            <p className="guarantee-product-description">{product.description}</p>
            <ul className="guarantee-product-details">
              {product.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            {guarantee && (
              <dl className="guarantee-record-grid">
                <div>
                  <dt>Production date</dt>
                  <dd>{formatDate(guarantee.productionDate)}</dd>
                </div>
                <div>
                  <dt>Guarantee period</dt>
                  <dd>2 years limited</dd>
                </div>
                <div>
                  <dt>Coverage through</dt>
                  <dd>{formatDate(guarantee.coverageThrough)}</dd>
                </div>
                <div>
                  <dt>Sample status</dt>
                  <dd>
                    <span
                      className={`guarantee-status${guarantee.status === "Sample expired" ? " is-expired" : ""}`}
                    >
                      {guarantee.status}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Production batch</dt>
                  <dd>{guarantee.productionBatch}</dd>
                </div>
              </dl>
            )}
            <Link className="text-link" href={`/products/${product.id}`}>
              View product details <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00Z`));
}
