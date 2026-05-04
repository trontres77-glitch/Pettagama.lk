'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-main">
      {/* Bead string decoration */}
      <div className="bead-string" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="bead" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex flex-col mb-4">
              <span className="text-2xl font-black text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
                Pettagama<span style={{ color: '#E11D48' }}>.lk</span>
              </span>
              <span className="text-xs text-gray-400 tracking-widest uppercase mt-0.5">Everything for Arts & Crafts</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
              Your trusted online store for premium craft materials. Serving passionate crafters across Sri Lanka with quality beads, threads, butterfly embellishments and more.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.facebook.com/official.pettagama" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-colors" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://www.instagram.com/pettagama.lk" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-colors" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@pettagama.lk" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-colors" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512"><path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14z"/></svg>
              </a>
              <a href="mailto:onlinepettagama@gmail.com" className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-colors" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="footer-heading">Shop</h4>
            <ul className="space-y-2">
              {['All Materials','Categories','New Arrivals','Best Sellers','Craft Worlds','Bundles','Bulk Orders'].map(l => (
                <li key={l}><Link href="/shop" className="footer-link">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="space-y-2">
              {[['About Us','/about'],['Our Story','/about'],['Careers','#'],['Blog','#'],['Track Order','#'],['Sustainability','#']].map(([l, h]) => (
                <li key={l}><Link href={h} className="footer-link">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="footer-heading">Help & Support</h4>
            <ul className="space-y-2">
              {[['Help Center','/contact'],['Shipping & Delivery','#'],['Returns & Refunds','#'],['Track Order','#'],['FAQs','#'],['Contact Us','/contact']].map(([l, h]) => (
                <li key={l}><Link href={h} className="footer-link">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Customer care + payments */}
        <div className="grid md:grid-cols-2 gap-6 py-8 border-t border-white/10">
          <div>
            <h4 className="footer-heading mb-3">Customer Care</h4>
            <div className="space-y-1.5 text-sm text-gray-400">
              <p>📞 +94 77 460 2572</p>
              <p>📞 +94 34 220 2519</p>
              <p>✉️ onlinepettagama@gmail.com</p>
              <p>📍 Kalutara, Sri Lanka</p>
              <p>🕐 Mon–Sat: 9:00 AM – 6:00 PM</p>
              <p>🕐 Sunday: 10:00 AM – 5:00 PM</p>
            </div>
          </div>
          <div>
            <h4 className="footer-heading mb-3">We Accept</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {['VISA','MC','AMEX','iPay'].map(p => (
                <span key={p} className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-300"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  {p}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>🔒</span>
              <span>100% Secure Payments</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10 text-xs text-gray-500">
          <p>© 2025 Pettagama.lk. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
