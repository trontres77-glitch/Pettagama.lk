'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [dot, setDot] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDot(d => (d + 1) % 3), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero-section">
      {/* THE hero image — Create. Inspire. Craft. text is inside the image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Pettagama.lk – Create. Inspire. Craft."
          className="w-full h-full object-cover object-center"
        />
        {/* subtle left overlay so buttons stay readable */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(100deg, rgba(9,18,47,0.72) 0%, rgba(9,18,47,0.45) 45%, rgba(9,18,47,0.05) 80%)'
        }}/>
      </div>

      {/* Floating product cards — top-right, matching reference */}
      <div className="hero-cards-wrap">
        <div className="hero-float-card" style={{ animationDelay:'0s' }}>
          <span className="hfc-badge trending">Trending</span>
          <p className="hfc-name">Glass Beads Mix</p>
          <p className="hfc-price">From LKR 250.00</p>
        </div>
        <div className="hero-float-card" style={{ animationDelay:'0.4s' }}>
          <span className="hfc-badge new-arr">New Arrival</span>
          <p className="hfc-name">Butterfly Decor Set</p>
          <p className="hfc-price">From LKR 320.00</p>
        </div>
      </div>

      {/* Bottom-left content — ONLY buttons + chips, no headline text */}
      <div className="hero-content">
        {/* 3 CTA buttons */}
        <div className="hero-btns">
          <Link href="/shop">
            <button className="btn-hero-red">Browse Materials →</button>
          </Link>
          <Link href="/categories">
            <button className="btn-hero-outline">Shop Collections →</button>
          </Link>
          <Link href="/craft-worlds">
            <button className="btn-hero-ghost">Explore Craft Worlds →</button>
          </Link>
        </div>

        {/* Trending chips */}
        <div className="hero-chips">
          <span className="chip-label">
            <span className="chip-dot"/>Trending now:
          </span>
          {['Butterfly Collection','Glass Beads','Silk Threads','Charms & Pendants'].map(tag => (
            <Link key={tag} href={`/shop?search=${encodeURIComponent(tag)}`}>
              <span className="hero-chip">{tag}</span>
            </Link>
          ))}
        </div>

        {/* Dots */}
        <div className="hero-dots">
          {[0,1,2].map(i => (
            <button key={i} onClick={() => setDot(i)}
              className={`slide-dot ${dot === i ? 'active' : ''}`}/>
          ))}
        </div>
      </div>
    </section>
  );
}
