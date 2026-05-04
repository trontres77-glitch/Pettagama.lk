'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const ITEMS = [
  { title:'DIY Bracelet Ideas', label:'Easy & Beautiful', img:'/images/inspo-bracelet.jpg', href:'/inspiration' },
  { title:'Festival Decoration', label:'Step-by-step guide', img:'/images/inspo-festival.jpg', href:'/inspiration' },
  { title:'Butterfly Wall Art', label:'Creative & Elegant', img:'/images/inspo-butterfly-art.jpg', href:'/inspiration' },
  { title:'Gift Wrapping', label:'Stylish Ideas', img:'/images/inspo-gift-wrap.jpg', href:'/inspiration' },
  { title:'Home Decor', label:'Craft with Love', img:'/images/inspo-home-decor.jpg', href:'/inspiration' },
];
const GRADS=['linear-gradient(135deg,rgba(30,58,138,0.6),rgba(124,58,237,0.4))','linear-gradient(135deg,rgba(225,29,72,0.6),rgba(147,51,234,0.4))','linear-gradient(135deg,rgba(15,23,42,0.7),rgba(30,58,138,0.5))','linear-gradient(135deg,rgba(147,51,234,0.6),rgba(225,29,72,0.4))','linear-gradient(135deg,rgba(30,58,138,0.6),rgba(5,150,105,0.4))'];

export default function InspirationGallery() {
  return (
    <section className="section-gap">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-eyebrow">Creative Ideas</p>
            <h2 className="section-title">Get Inspired</h2>
          </div>
          <Link href="/inspiration" className="view-all-link">View all inspiration <ArrowRight size={14}/></Link>
        </div>
        <div className="inspiration-grid">
          {ITEMS.map((item,i) => (
            <Link key={item.title} href={item.href}>
              <div className="inspiration-card group">
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={e=>{e.target.style.display='none';}}/>
                <div className="absolute inset-0" style={{background:GRADS[i%GRADS.length]}}/>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"/>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-bold text-sm">{item.title}</p>
                  <p className="text-white/60 text-xs mt-0.5">{item.label}</p>
                </div>
                <div className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={12} className="text-white"/>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
