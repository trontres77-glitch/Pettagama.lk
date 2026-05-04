'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const TRENDING = [
  { name:'Summer Craft Collection', label:'New', img:'/images/trend-summer.jpg', href:'/shop', color:'#E11D48' },
  { name:'Festival Decor Essentials', label:'Hot', img:'/images/trend-festival.jpg', href:'/shop', color:'#7C3AED' },
  { name:'Butterfly Magic Collection', label:'New', img:'/images/trend-butterfly.jpg', href:'/shop', color:'#E11D48' },
  { name:'Pastel Beads New Arrivals', label:'New', img:'/images/trend-pastel.jpg', href:'/shop', color:'#2563EB' },
  { name:'Handmade Gift Ideas', label:'Popular', img:'/images/trend-gift.jpg', href:'/shop', color:'#059669' },
];

export default function TrendingSection() {
  return (
    <section className="section-gap">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-eyebrow">What's Hot Right Now</p>
            <h2 className="section-title">Trending This Season</h2>
          </div>
          <Link href="/shop" className="view-all-link">View more <ArrowRight size={14}/></Link>
        </div>
        <div className="trending-grid">
          {TRENDING.map(t => (
            <Link key={t.name} href={t.href}>
              <div className="trending-card group">
                <div className="relative overflow-hidden" style={{aspectRatio:'4/3'}}>
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                    onError={e=>{ e.target.style.background=t.color+'33'; e.target.style.display='block'; }}/>
                  <div className="trending-badge" style={{background:t.color}}>{t.label}</div>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-gray-700 leading-tight line-clamp-2">{t.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-gray-400">Shop now</span>
                    <div className="w-5 h-5 rounded-lg flex items-center justify-center" style={{background:t.color}}>
                      <ArrowRight size={10} className="text-white"/>
                    </div>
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
