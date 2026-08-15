import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Address from "@/components/shopping-view/address";
import ShoppingOrders from "@/components/shopping-view/orders";
import ShoppingFooter from "@/components/shopping-view/footer";
import { useSelector } from "react-redux";
import { ShoppingBag, Heart, MapPin, Award, User, Sparkles } from "lucide-react";

function ShoppingAccount() {
  const { user } = useSelector((state) => state.auth);
  const { wishlist } = useSelector((state) => state.shopProducts) || {};

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-10 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Shopora Member</span>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
              Welcome back, {user?.userName || "Shopper"}! <Sparkles className="w-5 h-5 text-amber-400 fill-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Reward Points</div>
              <div className="text-lg font-black text-amber-400">250 PTS</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 space-y-8">
        
        {/* Overview Stats Cards matching Shopora Mockup Image 2 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</div>
              <div className="text-xl font-black text-slate-900">12</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-black">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Wishlist Items</div>
              <div className="text-xl font-black text-slate-900">{wishlist?.length || 8}</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-black">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Saved Addresses</div>
              <div className="text-xl font-black text-slate-900">3</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-black">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reward Points</div>
              <div className="text-xl font-black text-slate-900">250</div>
            </div>
          </div>
        </div>

        {/* Tabs for Orders & Address */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
          <Tabs defaultValue="orders">
            <TabsList className="bg-slate-100 p-1 rounded-2xl mb-6">
              <TabsTrigger value="orders" className="rounded-xl font-bold text-xs px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-indigo-600 shadow-none">
                My Orders & Track
              </TabsTrigger>
              <TabsTrigger value="address" className="rounded-xl font-bold text-xs px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-indigo-600 shadow-none">
                Shipping Addresses
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <ShoppingOrders />
            </TabsContent>

            <TabsContent value="address">
              <Address />
            </TabsContent>
          </Tabs>
        </div>

      </div>

      <ShoppingFooter />
    </div>
  );
}

export default ShoppingAccount;
