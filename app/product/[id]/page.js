'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CartProvider, useCart } from '@/components/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartPanel from '@/components/CartPanel';
import { ShoppingCart, Heart, Star, Minus, Plus, ArrowLeft, Shield, Truck, RotateCcw } from 'lucide-react';

const DEMO = {
  id:'p1', name:'Glass Beads Mix (50pcs)', category:'Beads', price:450, originalPrice:500, stock:25,
  isBestSeller:true, isActive:true, salesCount:89,
  images:['/images/product-glass-beads.jpg','/images/cat-beads.jpg','/images/beads-bowl.jpg'],
  description:'High quality mixed glass beads in beautiful colors. Perfect for jewelry making, bracelets, crafts and creative DIY projects. Each pack contains 50 assorted beads in various colors.',
  material:'Glass', package:'50pcs', usage:'Jewelry, Bracelets, Necklaces, DIY Crafts',
};

function ProductContent() {
  const { id } = useParams();
  const [product, setProduct] = useState(DEMO);
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [liked, setLiked] = useState(false);
  const [tab, setTab] = useState('desc');
  const { dispatch } = useCart();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) setProduct({...d, id: d.id||d._id}); })
      .catch(() => {});
  }, [id]);

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : null;
  const addToCart = () => dispatch({ type:'ADD_ITEM', item:{ ...product, qty } });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gray-600 transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-gray-600 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm" style={{aspectRatio:'1/1'}}>
              <img src={product.images?.[selectedImg] || product.images?.[0] || '/images/product-glass-beads.jpg'}
                alt={product.name} className="w-full h-full object-cover"
                onError={e=>{e.target.style.background='#1E3A8A22';}}/>
            </div>
            <div className="flex gap-2">
              {(product.images||[]).slice(0,4).map((img,i) => (
                <button key={i} onClick={()=>setSelectedImg(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${selectedImg===i?'border-blue-500 shadow-md':'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover"
                    onError={e=>{e.target.style.background='#1E3A8A22';}}/>
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              {discount && <span className="badge-sale">-{discount}%</span>}
              {product.isNew && <span className="badge-new">New Arrival</span>}
              {product.isBestSeller && <span className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{background:'#1E3A8A'}}>🔥 Best Seller</span>}
            </div>
            <h1 className="text-2xl font-black text-gray-900 mb-2 leading-tight" style={{fontFamily:'var(--font-playfair)'}}>{product.name}</h1>
            <p className="text-sm text-gray-400 mb-4">{product.category}</p>

            <div className="flex items-center gap-1 mb-4">
              {[1,2,3,4,5].map(s=><Star key={s} size={15} className="text-yellow-400 fill-yellow-400"/>)}
              <span className="text-xs text-gray-400 ml-2">(122 reviews) · {product.salesCount} sold</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-black" style={{color:'#E11D48',fontFamily:'var(--font-playfair)'}}>
                LKR {product.price?.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-300 line-through">LKR {product.originalPrice?.toLocaleString()}</span>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${product.stock>10?'text-green-600':product.stock>0?'text-orange-500':'text-red-500'}`}>
                <span className={`w-2 h-2 rounded-full ${product.stock>10?'bg-green-500':product.stock>0?'bg-orange-400':'bg-red-500'}`}/>
                {product.stock>10?'In Stock':product.stock>0?`Only ${product.stock} left`:'Out of Stock'}
              </span>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"><Minus size={14}/></button>
                <span className="w-12 text-center font-bold text-sm">{qty}</span>
                <button onClick={()=>setQty(q=>Math.min(product.stock,q+1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"><Plus size={14}/></button>
              </div>
              <button onClick={()=>setLiked(!liked)} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${liked?'bg-red-50 border-red-200':'border-gray-200 hover:border-gray-300'}`}>
                <Heart size={16} className={liked?'text-red-500 fill-red-500':'text-gray-400'}/>
              </button>
            </div>

            <div className="flex gap-3 mb-6">
              <button onClick={addToCart} disabled={product.stock===0}
                className="flex-1 btn-primary justify-center">
                <ShoppingCart size={16}/> Add to Cart
              </button>
              <button onClick={()=>{ addToCart(); window.location.href='/checkout'; }}
                disabled={product.stock===0}
                className="flex-1 btn-navy justify-center">
                Buy Now
              </button>
            </div>

            {/* Trust pills */}
            <div className="grid grid-cols-3 gap-3">
              {[{icon:Shield,t:'100% Secure',s:'Safe checkout'},{icon:Truck,t:'Fast Delivery',s:'Across Sri Lanka'},{icon:RotateCcw,t:'Easy Returns',s:'Hassle free'}].map(i=>(
                <div key={i.t} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-gray-50 text-center">
                  <i.icon size={16} className="text-gray-400"/>
                  <p className="text-xs font-semibold text-gray-700">{i.t}</p>
                  <p className="text-[10px] text-gray-400">{i.s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100">
            {[{id:'desc',label:'Description'},{id:'materials',label:'Materials'},{id:'shipping',label:'Shipping Info'}].map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)}
                className={`px-6 py-4 text-sm font-semibold transition-all border-b-2 ${tab===t.id?'border-blue-600 text-blue-700':'border-transparent text-gray-500 hover:text-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="p-6 text-sm text-gray-600 leading-relaxed">
            {tab==='desc' && <p>{product.description || 'Premium quality product from Pettagama.lk. Carefully selected for crafters who demand the best.'}</p>}
            {tab==='materials' && (
              <div className="space-y-3">
                {[{l:'Material',v:product.material||'Premium Quality'},{l:'Package',v:product.package||'As described'},{l:'Usage',v:product.usage||'Jewelry, DIY crafts'}].map(m=>(
                  <div key={m.l} className="flex gap-4"><span className="font-semibold w-24 flex-shrink-0 text-gray-700">{m.l}:</span><span>{m.v}</span></div>
                ))}
              </div>
            )}
            {tab==='shipping' && (
              <div className="space-y-2">
                <p>🚚 Estimated delivery: 1–3 working days</p>
                <p>🆓 Free delivery on orders over LKR 5,000</p>
                <p>📦 Standard delivery: LKR 300</p>
                <p>🏝️ Islandwide delivery available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const [cartOpen,setCartOpen]=useState(false);
  return(
    <CartProvider>
      <Navbar onCartOpen={()=>setCartOpen(true)}/>
      <ProductContent/>
      <Footer/>
      <CartPanel isOpen={cartOpen} onClose={()=>setCartOpen(false)}/>
    </CartProvider>
  );
}
