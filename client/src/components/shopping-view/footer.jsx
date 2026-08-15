import { ShoppingBag, Facebook, Twitter, Instagram, Youtube, CreditCard, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

function ShoppingFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/shop/home" className="flex items-center gap-1 text-2xl font-black tracking-tight text-white">
              <span>Shopora</span>
              <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block"></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Your premiere destination for trendsetting fashion, luxury accessories, modern footwear, and high-tech gadgets. Curated quality for your elevated lifestyle.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all text-slate-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all text-slate-400">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all text-slate-400">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-wider">Shop Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop/listing?category=women" className="hover:text-white transition-colors">Women's Fashion</Link></li>
              <li><Link to="/shop/listing?category=men" className="hover:text-white transition-colors">Men's Apparel</Link></li>
              <li><Link to="/shop/listing?category=kids" className="hover:text-white transition-colors">Kids Collection</Link></li>
              <li><Link to="/shop/listing?category=footwear" className="hover:text-white transition-colors">Footwear & Sneakers</Link></li>
              <li><Link to="/shop/listing?category=accessories" className="hover:text-white transition-colors">Watches & Bags</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Mobile Apps & Trust */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-wider">Download App</h4>
            <p className="text-xs text-slate-400">Get 15% off your first order on the Shopora app.</p>
            <div className="space-y-2">
              <a href="#" className="block w-full bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl p-2.5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="text-xs">
                    <div className="text-[10px] text-slate-400 font-medium">Download on the</div>
                    <div className="text-white font-bold">App Store</div>
                  </div>
                </div>
              </a>
              <a href="#" className="block w-full bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl p-2.5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="text-xs">
                    <div className="text-[10px] text-slate-400 font-medium">GET IT ON</div>
                    <div className="text-white font-bold">Google Play</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & payments */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Shopora Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded font-bold text-[10px]">VISA</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded font-bold text-[10px]">MASTERCARD</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded font-bold text-[10px]">PAYPAL</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded font-bold text-[10px]">APPLE PAY</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded font-bold text-[10px]">UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default ShoppingFooter;
