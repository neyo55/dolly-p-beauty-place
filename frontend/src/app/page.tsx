import Image from "next/image";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types/product";

const categories = [
  {
    name: "Skincare",
    description: "Care for your natural glow",
    icon: "✧",
    color: "category-pink",
  },
  {
    name: "Makeup",
    description: "Express your beauty",
    icon: "◈",
    color: "category-peach",
  },
  {
    name: "Fragrances",
    description: "Scents worth remembering",
    icon: "❋",
    color: "category-lilac",
  },
  {
    name: "Body Care",
    description: "Everyday self-care essentials",
    icon: "♡",
    color: "category-cream",
  },
];


function formatPrice(price: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

export default async function Home() {
  // Retrieve live products from the Google Sheets database.
  let featuredProducts: Product[] = [];

  try {
    const products = await getProducts();

    // Display products that are available for sale.
    featuredProducts = products.filter(
      (product) => product.availableQuantity > 0
    );

  } catch (error) {
    console.error("Unable to load featured products:", error);
  }

  return (
    <main>
      {/* Announcement bar */}
      <div className="announcement">
        <p>
          A little beauty, a little luxury. Discover your favourites at Dolly P
          Beauty Place.
        </p>
      </div>

      {/* Navigation */}
      <header className="site-header">
        <div className="nav-container">
          <a
            href="/"
            className="brand brand-image"
            aria-label="Dolly P. Beauty Place home"
          >
            <Image
              src="/images/logo/dolly-p-logo.webp"
              alt="Dolly P. Beauty Place"
              width={170}
              height={170}
              priority
            />
          </a>

          <nav className="desktop-nav">
            <a href="/">Home</a>
            <a href="#categories">Categories</a>
            <a href="#products">Shop</a>
            <a href="#about">About Us</a>
          </nav>

          <div className="nav-actions">
            <a href="/shop" className="nav-shop-link">
              Explore Shop
            </a>

            <a href="/cart" className="cart-button" aria-label="Shopping cart">
              ♡ <span>0</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR BEAUTY, YOUR WAY</span>

          <h1>
            Beauty begins
            <br />
            with <em>you.</em>
          </h1>

          <p>
            Discover beauty essentials, skincare favourites and beautiful
            fragrances selected to make every day feel special.
          </p>

          <div className="hero-actions">
            <a href="/shop" className="primary-button">
              Explore Collection <span>→</span>
            </a>

            <a href="#categories" className="text-button">
              Discover more
            </a>
          </div>

          <div className="hero-note">
            <span>✧</span> Your everyday beauty destination
          </div>
        </div>

        <div className="hero-visual">
          <Image
            className="hero-banner"
            src="/images/banners/homepage-banner.webp"
            alt="Dolly P. Beauty Place cosmetics, skincare and perfume collection"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 50vw"
          />

          <div className="hero-floating-card">
            <span>✧</span>

            <div>
              <strong>A little glow</strong>
              <small>Goes a long way.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR FAVOURITES</span>
            <h2>Shop by category</h2>
          </div>

          <a href="/categories" className="section-link">
            View all categories →
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={`/shop?category=${encodeURIComponent(category.name)}`}
              className={`category-card ${category.color}`}
              key={category.name}
            >
              <span className="category-icon">{category.icon}</span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="section products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LOVED BY OUR CUSTOMERS</span>
            <h2>Featured favourites</h2>
            <p className="section-description">
              A little something to make you feel wonderful.
            </p>
          </div>

          <a href="/shop" className="section-link">
            Shop all products →
          </a>
        </div>

        <div className="product-grid">
  {featuredProducts.slice(0, 8).map((product, index) => {
    const productColors = [
      "product-pink",
      "product-blue",
      "product-gold",
      "product-lilac",
    ];

    const productSymbols = ["✧", "♡", "❋", "✦"];

    return (
      <article className="product-card" key={product.productId}>
        <a
          href={`/products/${product.productId}`}
          className="product-image-link"
        >
          <div
            className={`product-image ${
              productColors[index % productColors.length]
            }`}
            style={
              product.imageUrl
                ? {
                    backgroundImage: `url("${product.imageUrl}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
          >
            <span className="product-symbol">
              {product.imageUrl
                ? ""
                : productSymbols[index % productSymbols.length]}
            </span>

            {!product.imageUrl && (
              <span className="product-brand">
                DOLLY P. BEAUTY
              </span>
            )}

            <span className="product-badge">
              {product.stockStatus}
            </span>
          </div>
        </a>

        <div className="product-information">
          <span className="product-category">
            {product.category}
          </span>

          <h3>
            <a href={`/products/${product.productId}`}>
              {product.name}
            </a>
          </h3>

          <div className="product-bottom">
            <strong>{formatPrice(product.sellingPrice)}</strong>

            <a
              href={`/products/${product.productId}`}
              className="product-view-button"
              aria-label={`View ${product.name}`}
            >
              →
            </a>
          </div>
        </div>
      </article>
    );
  })}
</div>

{featuredProducts.length === 0 && (
  <p className="section-description">
    Our product collection is being updated. Please check back shortly.
  </p>
)}
      </section>

      {/* Promotional banner */}
      <section className="promo-section">
        <div className="promo-content">
          <span className="eyebrow">A MOMENT FOR YOURSELF</span>

          <h2>
            Because you deserve
            <br />
            to feel <em>beautiful.</em>
          </h2>

          <p>
            Make self-care part of your everyday routine with beauty essentials
            you'll love.
          </p>

          <a href="/shop" className="primary-button">
            Find your favourites →
          </a>
        </div>

        <div className="promo-images">
          <Image
            src="/images/banners/promotional-banner-1.webp"
            alt="Dolly P. beauty and skincare products"
            fill
            sizes="(max-width: 700px) 90vw, 35vw"
          />
        </div>
      </section>

      <section className="promo-strip">
        <Image
          src="/images/banners/promotional-banner-2.webp"
          alt="Explore perfumes, body care and beauty products"
          fill
          sizes="100vw"
        />
      </section>

      {/* Why shop with us */}
      <section className="section benefits-section" id="about">
        <div className="section-heading centered-heading">
          <div>
            <span className="eyebrow">THE DOLLY P. EXPERIENCE</span>
            <h2>Beauty shopping, made lovely.</h2>
          </div>
        </div>

        <div className="benefits-grid">
          <div className="benefit">
            <span>✧</span>
            <h3>Beautiful selections</h3>
            <p>
              Discover carefully selected beauty and personal-care essentials.
            </p>
          </div>

          <div className="benefit">
            <span>♡</span>
            <h3>Easy ordering</h3>
            <p>Browse your favourites and place your order with ease.</p>
          </div>

          <div className="benefit">
            <span>❋</span>
            <h3>Personal care</h3>
            <p>We're here to help you find products you'll enjoy.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <Image
                src="/images/logo/dolly-p-logo.webp"
                alt="Dolly P. Beauty Place"
                width={145}
                height={145}
              />
            </a>

            <p>
              Your everyday destination for beauty, skincare and self-care
              essentials.
            </p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="/shop">Shop all</a>
            <a href="#categories">Categories</a>
            <a href="#products">Featured products</a>
          </div>

          <div className="footer-column">
            <h3>Information</h3>
            <a href="#about">About us</a>
            <a href="/contact">Contact</a>
            <a href="/faq">FAQs</a>
          </div>

          <div className="footer-column">
            <h3>Visit or contact us</h3>

            <p>Gbadamosi Road, Grammar School, Ikorodu</p>

            <a
              href="https://wa.me/2349167340807"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: 0916 734 0807
            </a>

            <a href="tel:+2347014791740">Call: 0701 479 1740</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Dolly P. Beauty Place. All rights reserved.</p>

          <p>Made with ♡ for your everyday beauty.</p>
        </div>
      </footer>
    </main>
  );
}
