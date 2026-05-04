'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

const DEMO = [
  { id:'p1', name:'Glass Beads Mix (50pcs)', category:'Beads', price:450, originalPrice:500, stock:25, isBestSeller:true, salesCount:89, images:['/images/product-glass-beads.jpg'] },
  { id:'p2', name:'Crystal AB Beads (100pcs)', category:'Beads', price:750, stock:35, isBestSeller:true, salesCount:67, images:['/images/product-pearl-beads.jpg'] },
  { id:'p3', name:'Silk Threads Set (10pcs)', category:'Strings & Threads', price:850, stock:12, salesCount:54, images:['/images/product-silk-threads.jpg'] },
  { id:'p4', name:'Metal Charms Mix (20pcs)', category:'Charms & Pendants', price:550, stock:30, salesCount:48, images:['/images/product-metal-charms.jpg'] },
  { id:'p5', name:'Gold Jump Rings (100pcs)', category:'Hooks & Findings', price:380, stock:45, isBestSeller:true, salesCount:43, images:['/images/product-jump-rings.jpg'] },
  { id:'p6', name:'Butterfly Decorations (12pcs)', category:'Butterfly Embellishments', price:320, originalPrice:400, stock:8, isNew:true, salesCount:31, images:['/images/product-butterfly.jpg'] },
  { id:'p7', name:'Elastic String 1mm (10m)', category:'Strings & Threads', price:250, stock:50, salesCount:28, images:['/images/product-elastic.jpg'] },
  { id:'p8', name:'Pearl Beads Set (30pcs)', category:'Beads', price:620, stock:3, isNew:true, salesCount:22, images:['/images/product-acrylic.jpg'] },
];

export default function FeaturedProducts({ title='Best Sellers', filter='bestSeller' }) {
  const [products, setProducts] = useState(DEMO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const p = filter==='bestSeller'?'bestSeller=true':filter==='new'?'isNew=true':'featured=true';
    fetch(`/api/products?${p}&limit=8`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d?.products?.length) setProducts(d.products.map(p=>({...p,id:p.id||p._id}))); else setProducts(DEMO); })
      .catch(() => setProducts(DEMO))
      .finally(() => setLoading(false));
  }, [filter]);

  const link = filter==='bestSeller'?'/shop?bestSeller=true':filter==='new'?'/shop?isNew=true':'/shop';
  return (
    <section className="section-gap">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-eyebrow">Handpicked for You</p>
            <h2 className="section-title">{title}</h2>
          </div>
          <Link href={link} className="view-all-link">View all products <ArrowRight size={14}/></Link>
        </div>
        {loading ? (
          <div className="product-grid">{Array.from({length:4}).map((_,i)=><div key={i} className="skeleton rounded-2xl" style={{height:'300px'}}/>)}</div>
        ) : (
          <div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>
        )}
      </div>
    </section>
  );
}
