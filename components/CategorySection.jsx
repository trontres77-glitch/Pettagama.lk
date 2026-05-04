'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';

const BLUE = 'linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%)';
const RED  = 'linear-gradient(135deg,#E11D48 0%,#F43F5E 100%)';

const CATS = [
  { name:'Beads', count:'300+ Items', img:'/images/cat-beads.jpg', href:'/shop?category=Beads', theme:'blue' },
  { name:'Strings & Threads', count:'200+ Items', img:'/images/cat-threads.jpg', href:'/shop?category=Strings+%26+Threads', theme:'red' },
  { name:'Charms & Pendants', count:'300+ Items', img:'/images/cat-charms.jpg', href:'/shop?category=Charms+%26+Pendants', theme:'blue' },
  { name:'Butterflies & Embellishments', count:'200+ Items', img:'/images/cat-butterflies.jpg', href:'/shop?category=Butterfly+Embellishments', theme:'red' },
  { name:'Hooks & Findings', count:'180+ Items', img:'/images/cat-hooks.jpg', href:'/shop?category=Hooks+%26+Findings', theme:'blue' },
];

export default function CategorySection() {
  const [liked, setLiked] = useState({});
  return (
    <section className="section-gap">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-eyebrow">Browse by Type</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <Link href="/categories" className="view-all-link">View all categories <ArrowRight size={14}/></Link>
        </div>
        <div className="category-grid">
          {CATS.map((cat, i) => (
            <Link key={cat.name} href={cat.href}>
              <div className="category-card-square group">
                {/* Real image background */}
                <img src={cat.img} alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={e => { e.target.style.display='none'; }}/>
                {/* Gradient overlay matching alternating blue/red */}
                <div className="absolute inset-0" style={{
                  background: cat.theme === 'blue'
                    ? 'linear-gradient(135deg,rgba(30,58,138,0.75),rgba(37,99,235,0.5))'
                    : 'linear-gradient(135deg,rgba(225,29,72,0.75),rgba(244,63,94,0.5))'
                }}/>
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background:'rgba(255,255,255,0.06)' }}/>
                {/* Wishlist */}
                <button onClick={e => { e.preventDefault(); setLiked(l => ({...l,[cat.name]:!l[cat.name]})); }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors z-10">
                  <Heart size={14} className={liked[cat.name] ? 'text-red-300 fill-red-300' : 'text-white'}/>
                </button>
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between">
                  <div>
                    <p className="text-white font-bold text-sm leading-tight drop-shadow">{cat.name}</p>
                    <p className="text-white/70 text-xs">{cat.count}</p>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/35 transition-colors flex-shrink-0">
                    <ArrowRight size={13} className="text-white"/>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
