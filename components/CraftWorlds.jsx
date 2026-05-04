'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const WORLDS = [
  { name:'Beading Studio', count:'120+ items', img:'/images/world-beading.jpg', href:'/shop?category=Beads', grad:'linear-gradient(135deg,rgba(30,58,138,0.7),rgba(124,58,237,0.5))' },
  { name:'DIY Jewelry', count:'150+ items', img:'/images/world-jewelry.jpg', href:'/shop?category=Charms+%26+Pendants', grad:'linear-gradient(135deg,rgba(225,29,72,0.7),rgba(244,63,94,0.5))' },
  { name:'Gift Making', count:'90+ items', img:'/images/world-gift.jpg', href:'/shop', grad:'linear-gradient(135deg,rgba(30,58,138,0.7),rgba(37,99,235,0.5))' },
  { name:'Event Decorations', count:'110+ items', img:'/images/world-events.jpg', href:'/shop', grad:'linear-gradient(135deg,rgba(225,29,72,0.7),rgba(147,51,234,0.5))' },
  { name:'Kids Craft Kits', count:'80+ items', img:'/images/world-kids.jpg', href:'/shop', grad:'linear-gradient(135deg,rgba(30,58,138,0.7),rgba(5,150,105,0.5))' },
];

export default function CraftWorlds() {
  return (
    <section className="section-gap">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-eyebrow">Themed Collections</p>
            <h2 className="section-title">Explore Craft Worlds</h2>
          </div>
          <Link href="/craft-worlds" className="view-all-link">View all worlds <ArrowRight size={14}/></Link>
        </div>
        <div className="category-grid">
          {WORLDS.map((w) => (
            <Link key={w.name} href={w.href}>
              <div className="category-card-square group">
                <img src={w.img} alt={w.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={e => { e.target.style.display='none'; }}/>
                <div className="absolute inset-0" style={{ background: w.grad }}/>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background:'rgba(255,255,255,0.07)' }}/>
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between">
                  <div>
                    <p className="text-white font-bold text-sm drop-shadow">{w.name}</p>
                    <p className="text-white/65 text-xs">{w.count}</p>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/35 transition-colors">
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
