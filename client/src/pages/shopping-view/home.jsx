import { Button } from "@/components/ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ShirtIcon,
  CloudLightning,
  BabyIcon,
  WatchIcon,
  UmbrellaIcon,
  Truck,
  ShieldCheck,
  Zap,
  Headphones,
  ArrowRight,
  Sparkles,
  Flame,
  CheckCircle2,
  Mail,
  Clock,
  RotateCcw,
  Lock,
  Headset,
  Award,
  Gift,
  Tag,
  Star,
  ShoppingBag
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { useNavigate, useOutletContext } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingFooter from "@/components/shopping-view/footer";

const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon, bgImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80", tag: "Apparel" },
  { id: "women", label: "Women", icon: CloudLightning, bgImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80", tag: "Fashion" },
  { id: "footwear", label: "Shoes", icon: Zap, bgImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80", tag: "Sneakers" },
  { id: "accessories", label: "Watches", icon: WatchIcon, bgImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80", tag: "Luxury" },
  { id: "accessories", label: "Bags", icon: UmbrellaIcon, bgImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80", tag: "Leather" },
  { id: "accessories", label: "Electronics", icon: Headphones, bgImage: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80", tag: "Gadgets" },
];

const dealItemsList = [
  {
    id: "deal-1",
    title: "Apple AirPods Pro",
    subtitle: "Wireless. Effortless. Magical.",
    price: "$199.00",
    oldPrice: "$249.00",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80",
    searchTerm: "AirPods"
  },
  {
    id: "deal-2",
    title: "Nike Air Max 270",
    subtitle: "Bold Cushioning. Pure Air.",
    price: "$129.00",
    oldPrice: "$160.00",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    searchTerm: "Air Max"
  },
  {
    id: "deal-3",
    title: "Fossil Chronograph",
    subtitle: "Precision Engineering. Black Steel.",
    price: "$149.00",
    oldPrice: "$189.00",
    discount: "21% OFF",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    searchTerm: "Fossil"
  },
  {
    id: "deal-4",
    title: "Sony WH-1000XM5",
    subtitle: "Industry Noise Cancelling. 30H Battery.",
    price: "$349.00",
    oldPrice: "$399.00",
    discount: "12% OFF",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
    searchTerm: "Sony"
  },
  {
    id: "deal-5",
    title: "Ray-Ban Clubmaster",
    subtitle: "Iconic Vintage. Polarized Lenses.",
    price: "$99.00",
    oldPrice: "$140.00",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
    searchTerm: "Ray-Ban"
  }
];

function ShoppingHome() {
  const { wishlist, setWishlist } = useOutletContext() || {};
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );

  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [currentDealIndex, setCurrentDealIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentDealIndex((prevIndex) => (prevIndex + 1) % dealItemsList.length);
        setFade(true);
      }, 250);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  function handleNavigateToListingPage(getCurrentItem, section) {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };

    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing?${section}=${encodeURIComponent(getCurrentItem.id)}`);
  }

  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Added to Cart!",
          description: "Item successfully added to your shopping bag.",
        });
      }
    });
  }

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!emailInput) return;
    setNewsletterSubscribed(true);
    toast({
      title: "Welcome to Shopora Club!",
      description: "You've successfully subscribed to exclusive offers.",
    });
    setEmailInput("");
  }

  const activeDeal = dealItemsList[currentDealIndex];
  const matchedDbProduct = productList?.find(p => p.title.toLowerCase().includes(activeDeal.searchTerm.toLowerCase())) || productList?.[0];

  const outletContext = useOutletContext();
  const isDarkMode = outletContext?.isDarkMode || false;

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0A0C14] text-white" : "bg-slate-50 text-slate-900"
    }`}>
      
      {/* SECTION 1: UNIFIED HERO SECTION (EXACT SAME WEBSITE LAYOUT IN LIGHT & DARK MODE) */}
      <section className={`py-8 transition-colors duration-300 border-b ${
        isDarkMode ? "bg-slate-950 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
      }`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Main Hero Card (8 Cols) */}
            <div className={`lg:col-span-8 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[440px] transition-all duration-300 ${
              isDarkMode 
                ? "bg-[#0B0D17] border border-slate-800 shadow-2xl" 
                : "bg-gradient-to-br from-indigo-50/80 via-purple-50/40 to-slate-50 border border-indigo-100/80 shadow-sm"
            }`}>
              {/* Background Backdrop Glow Curve */}
              <div className={`absolute top-1/2 -right-16 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
                isDarkMode ? "bg-pink-600/20" : "bg-indigo-200/50"
              }`} />
              <div className={`absolute -left-20 -bottom-20 w-80 h-80 rounded-full blur-2xl pointer-events-none ${
                isDarkMode ? "bg-purple-600/20" : "bg-purple-200/40"
              }`} />

              <div className="relative z-10 max-w-lg space-y-4">
                <span className={`inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                  isDarkMode 
                    ? "text-pink-300 bg-pink-500/10 border-pink-500/30" 
                    : "text-indigo-600 bg-indigo-100/80 border-indigo-200/60"
                }`}>
                  Summer Collection
                </span>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
                  Style that <br />
                  Speaks <span className={isDarkMode ? "text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400" : "text-indigo-600"}>You.</span>
                </h1>

                <p className={`text-sm md:text-base font-medium leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}>
                  Discover the latest trends in fashion, accessories and more. Shop now and elevate your style with Shopora.
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <Button
                    onClick={() => navigate("/shop/listing")}
                    className={`rounded-full font-bold px-7 py-6 text-sm flex items-center gap-2 hover:scale-105 transition-all ${
                      isDarkMode 
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/40" 
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30"
                    }`}
                  >
                    Shop Now <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => navigate("/shop/listing?category=women")}
                    variant="outline"
                    className={`rounded-full font-bold px-7 py-6 text-sm transition-all ${
                      isDarkMode 
                        ? "bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-md" 
                        : "border-slate-300 hover:border-indigo-600 hover:bg-indigo-50 text-slate-700"
                    }`}
                  >
                    Explore Collection
                  </Button>
                </div>
              </div>

              {/* Right Hero Model Image Overlay */}
              <div className="hidden sm:block absolute right-0 bottom-0 h-full w-1/2 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80"
                  alt="Shopora Fashion Model"
                  className="h-full w-full object-cover object-top mask-gradient"
                  style={{ maskImage: "linear-gradient(to right, transparent, black 30%)" }}
                />
              </div>

              {/* Floating Feature Pills */}
              <div className="hidden md:flex absolute top-6 right-6 flex-col gap-2.5 z-20">
                <div className={`backdrop-blur-md border rounded-2xl p-3 shadow-md flex items-center gap-3 w-48 transition-transform hover:scale-105 ${
                  isDarkMode 
                    ? "bg-slate-900/90 border-slate-800 text-white" 
                    : "bg-white/90 border-slate-200/80 text-slate-900"
                }`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isDarkMode ? "bg-indigo-900/50 text-indigo-400" : "bg-indigo-100 text-indigo-600"
                  }`}>
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Free Shipping</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>On orders above $50</div>
                  </div>
                </div>

                <div className={`backdrop-blur-md border rounded-2xl p-3 shadow-md flex items-center gap-3 w-48 transition-transform hover:scale-105 ${
                  isDarkMode 
                    ? "bg-slate-900/90 border-slate-800 text-white" 
                    : "bg-white/90 border-slate-200/80 text-slate-900"
                }`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isDarkMode ? "bg-purple-900/50 text-purple-400" : "bg-purple-100 text-purple-600"
                  }`}>
                    <RotateCcw className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Easy Returns</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>30 days return policy</div>
                  </div>
                </div>

                <div className={`backdrop-blur-md border rounded-2xl p-3 shadow-md flex items-center gap-3 w-48 transition-transform hover:scale-105 ${
                  isDarkMode 
                    ? "bg-slate-900/90 border-slate-800 text-white" 
                    : "bg-white/90 border-slate-200/80 text-slate-900"
                }`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isDarkMode ? "bg-emerald-900/50 text-emerald-400" : "bg-emerald-100 text-emerald-600"
                  }`}>
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Secure Payment</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>100% secure checkout</div>
                  </div>
                </div>

                <div className={`backdrop-blur-md border rounded-2xl p-3 shadow-md flex items-center gap-3 w-48 transition-transform hover:scale-105 ${
                  isDarkMode 
                    ? "bg-slate-900/90 border-slate-800 text-white" 
                    : "bg-white/90 border-slate-200/80 text-slate-900"
                }`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isDarkMode ? "bg-amber-900/50 text-amber-400" : "bg-amber-100 text-amber-600"
                  }`}>
                    <Headset className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">24/7 Support</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Dedicated support</div>
                  </div>
                </div>
              </div>

              {/* Carousel Dot Indicators */}
              <div className="relative z-10 flex items-center gap-2 pt-6">
                <span className={`w-8 h-2 rounded-full ${isDarkMode ? "bg-pink-500" : "bg-indigo-600"}`} />
                <span className={`w-2 h-2 rounded-full ${isDarkMode ? "bg-slate-700" : "bg-slate-300"}`} />
                <span className={`w-2 h-2 rounded-full ${isDarkMode ? "bg-slate-700" : "bg-slate-300"}`} />
              </div>
            </div>

            {/* Right Deal of the Day Box (4 Cols) - Animated Auto-Slider every 2s */}
            <div className={`lg:col-span-4 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group border transition-all duration-300 ${
              isDarkMode 
                ? "bg-slate-900 border-slate-800 shadow-xl text-white" 
                : "bg-gradient-to-br from-purple-100/90 via-indigo-50/70 to-white border-purple-200/80 shadow-sm text-slate-900"
            }`}>
              
              {/* Progress bar line animating across 2s */}
              <div 
                key={`bar-${currentDealIndex}`} 
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 animate-pulse"
                style={{
                  animation: "progress 2000ms linear infinite"
                }}
              />

              <div className={`transition-all duration-300 transform ${fade ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-4 scale-95"}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 ${
                    isDarkMode ? "text-pink-400" : "text-indigo-600"
                  }`}>
                    <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} /> Deal of the Day
                  </span>
                  <span className="bg-rose-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm shadow-rose-500/30 animate-bounce">
                    {activeDeal.discount}
                  </span>
                </div>

                <div className="mt-4 space-y-1 min-h-[52px]">
                  <h3 className={`text-2xl font-black leading-tight tracking-tight ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  }`}>
                    {activeDeal.title}
                  </h3>
                  <p className={`text-xs font-semibold line-clamp-1 ${
                    isDarkMode ? "text-slate-300" : "text-slate-600"
                  }`}>
                    {activeDeal.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className={`text-3xl font-black ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  }`}>
                    {activeDeal.price}
                  </span>
                  <span className="text-sm font-semibold text-slate-400 line-through">
                    {activeDeal.oldPrice}
                  </span>
                </div>

                <div className="mt-4">
                  <Button
                    onClick={() => {
                      if (matchedDbProduct) {
                        handleAddtoCart(matchedDbProduct._id, matchedDbProduct.totalStock);
                        navigate("/shop/checkout");
                      } else {
                        navigate("/shop/listing");
                      }
                    }}
                    className={`rounded-full font-bold text-xs px-5 py-5 flex items-center gap-2 transition-all hover:scale-105 ${
                      isDarkMode 
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30" 
                        : "bg-slate-900 hover:bg-indigo-600 text-white shadow-md shadow-slate-900/10"
                    }`}
                  >
                    ⚡ BUY NOW <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {/* Animated Deal Image with hover zoom */}
              <div className={`mt-4 flex justify-center items-center h-48 relative transition-all duration-300 ${fade ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
                <img
                  src={activeDeal.image}
                  alt={activeDeal.title}
                  className="max-h-44 w-auto object-contain drop-shadow-xl hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Interactive Deal Slide Selector Dots */}
              <div className={`pt-4 border-t flex items-center justify-between ${
                isDarkMode ? "border-slate-800" : "border-purple-200/60"
              }`}>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  Deal {currentDealIndex + 1} of {dealItemsList.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {dealItemsList.map((d, i) => (
                    <button
                      key={d.id}
                      onClick={() => {
                        setFade(false);
                        setTimeout(() => {
                          setCurrentDealIndex(i);
                          setFade(true);
                        }, 150);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === currentDealIndex
                          ? isDarkMode ? "w-6 bg-pink-500 shadow-sm shadow-pink-500/50" : "w-6 bg-indigo-600 shadow-sm shadow-indigo-600/50"
                          : isDarkMode ? "w-2 bg-slate-700 hover:bg-slate-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                      title={d.title}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: PROMO CARDS GRID */}
      <section className={`py-8 transition-colors duration-300 ${isDarkMode ? "bg-[#0A0C14]" : "bg-slate-50"}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Big Promo Box: Flat 50% Off On Fashion (6 Cols) */}
            <div className={`lg:col-span-6 rounded-3xl p-8 flex items-center justify-between relative overflow-hidden shadow-sm group cursor-pointer border transition-all duration-300 ${
              isDarkMode 
                ? "bg-slate-900 border-slate-800 text-white" 
                : "bg-gradient-to-r from-purple-100/90 to-indigo-100/60 border-purple-200/60 text-slate-900"
            }`} onClick={() => navigate("/shop/listing?category=women")}>
              <div className="space-y-3 z-10 max-w-xs">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                  isDarkMode ? "bg-purple-950/80 text-purple-300 border-purple-800" : "bg-white/80 text-indigo-600 border-indigo-200/50"
                }`}>
                  Trending
                </span>
                <h3 className="text-3xl font-black leading-tight">
                  Flat 50% Off <br />On Fashion
                </h3>
                <p className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>Limited time offer</p>
                <div className={`pt-2 flex items-center gap-1 text-xs font-black transition-colors ${
                  isDarkMode ? "text-pink-400 group-hover:text-pink-300" : "text-indigo-700 group-hover:text-indigo-900"
                }`}>
                  Shop Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80"
                alt="Flat 50% Off On Fashion"
                className="w-44 h-52 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right Stacked Promos: Accessories & Footwear (6 Cols) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Accessories Promo Box */}
              <div className={`rounded-3xl p-6 flex items-center justify-between relative overflow-hidden shadow-sm group cursor-pointer border transition-all duration-300 ${
                isDarkMode 
                  ? "bg-slate-900 border-slate-800 text-white" 
                  : "bg-emerald-50/80 border-emerald-200/60 text-slate-900"
              }`} onClick={() => navigate("/shop/listing?category=accessories")}>
                <div className="space-y-2 z-10">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    isDarkMode ? "bg-emerald-950/80 text-emerald-300" : "bg-white/80 text-emerald-700"
                  }`}>
                    Accessories
                  </span>
                  <h4 className="text-2xl font-black">
                    Min. 30% Off <br />On Top Brands
                  </h4>
                  <div className={`flex items-center gap-1 text-xs font-black ${
                    isDarkMode ? "text-emerald-400 group-hover:text-emerald-300" : "text-emerald-800 group-hover:text-emerald-900"
                  }`}>
                    Shop Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80"
                  alt="Accessories Promo"
                  className="w-32 h-32 object-contain group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Footwear Promo Box */}
              <div className={`rounded-3xl p-6 flex items-center justify-between relative overflow-hidden shadow-sm group cursor-pointer border transition-all duration-300 ${
                isDarkMode 
                  ? "bg-slate-900 border-slate-800 text-white" 
                  : "bg-orange-50/80 border-orange-200/60 text-slate-900"
              }`} onClick={() => navigate("/shop/listing?category=footwear")}>
                <div className="space-y-2 z-10">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    isDarkMode ? "bg-amber-950/80 text-amber-300" : "bg-white/80 text-orange-700"
                  }`}>
                    Footwear
                  </span>
                  <h4 className="text-2xl font-black">
                    Up to 40% Off <br />On Sneakers
                  </h4>
                  <div className={`flex items-center gap-1 text-xs font-black ${
                    isDarkMode ? "text-amber-400 group-hover:text-amber-300" : "text-orange-800 group-hover:text-orange-900"
                  }`}>
                    Shop Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
                  alt="Sneakers Promo"
                  className="w-36 h-28 object-contain group-hover:scale-105 transition-transform"
                />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: CATEGORIES BAR */}
      <section className={`py-10 transition-colors duration-300 border-y ${
        isDarkMode ? "bg-[#0B0D17] border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
      }`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black tracking-tight">Categories</h2>
            <Button
              onClick={() => navigate("/shop/listing")}
              variant="ghost"
              className={`text-xs font-bold flex items-center gap-1 ${
                isDarkMode ? "text-pink-400 hover:text-pink-300" : "text-indigo-600 hover:text-indigo-700"
              }`}
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categoriesWithIcon.map((cat) => (
              <div
                key={cat.label}
                onClick={() => handleNavigateToListingPage(cat, "category")}
                className={`group cursor-pointer rounded-2xl p-4 flex flex-col items-center justify-center text-center space-y-3 transition-all shadow-sm border ${
                  isDarkMode 
                    ? "bg-slate-900 border-slate-800 hover:border-pink-500/50 hover:bg-slate-800 text-white" 
                    : "bg-slate-50 border-slate-200/80 hover:bg-indigo-50/50 hover:border-indigo-300 text-slate-800"
                }`}
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 relative group-hover:scale-105 transition-transform shadow-inner">
                  <img src={cat.bgImage} alt={cat.label} className="w-full h-full object-cover" />
                </div>
                <span className={`text-sm font-extrabold transition-colors ${
                  isDarkMode ? "group-hover:text-pink-400 text-slate-200" : "group-hover:text-indigo-600 text-slate-800"
                }`}>
                  {cat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DARK SPOTLIGHT BANNER */}
      <section className={`py-10 transition-colors duration-300 ${isDarkMode ? "bg-[#0A0C14]" : "bg-slate-50"}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-slate-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden flex items-center justify-between shadow-xl border border-slate-800">
            <div className="space-y-4 z-10 max-w-md">
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
                New Arrivals
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Check Out The <br />
                <span className="text-indigo-400">New Collection</span>
              </h2>
              <p className="text-xs md:text-sm text-slate-400">
                Engineered with next-gen Air cushioning for maximum daily performance and urban street style.
              </p>
              <Button
                onClick={() => navigate("/shop/listing?category=footwear")}
                className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold px-7 py-6 text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="hidden md:block w-96 h-64 relative z-10">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80"
                alt="New Collection Sneaker"
                className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(99,102,241,0.3)] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: BEST SELLERS GRID */}
      <section className={`py-12 transition-colors duration-300 border-y ${
        isDarkMode ? "bg-[#0B0D17] border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
      }`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Best Sellers</h2>
              <p className={`text-xs mt-1 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                Highest rated products loved by thousands of shoppers
              </p>
            </div>
            <Button
              onClick={() => navigate("/shop/listing")}
              variant="ghost"
              className={`text-xs font-bold flex items-center gap-1 ${
                isDarkMode ? "text-pink-400 hover:text-pink-300" : "text-indigo-600 hover:text-indigo-700"
              }`}
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {productList && productList.length > 0
              ? productList.slice(0, 8).map((productItem) => (
                  <ShoppingProductTile
                    key={productItem._id}
                    handleGetProductDetails={handleGetProductDetails}
                    product={productItem}
                    handleAddtoCart={handleAddtoCart}
                    wishlist={wishlist}
                    setWishlist={setWishlist}
                  />
                ))
              : null}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURE VALUE PROPS BAR */}
      <section className={`py-10 transition-colors duration-300 ${isDarkMode ? "bg-[#0A0C14]" : "bg-slate-50"}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 rounded-3xl p-6 shadow-sm border transition-colors duration-300 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
          }`}>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold">Top Quality</h4>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Best in class products</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold">Handpicked</h4>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Curated just for you</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold">Great Prices</h4>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Unbeatable deals</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold">Trusted by 10K+</h4>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Happy customers</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: NEWSLETTER BANNER */}
      <section className={`py-12 transition-colors duration-300 border-t ${
        isDarkMode ? "bg-[#0B0D17] border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
      }`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className={`rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm border transition-colors duration-300 ${
            isDarkMode 
              ? "bg-slate-900 border-slate-800 text-white" 
              : "bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-100 border-indigo-200/60 text-slate-900"
          }`}>
            <div className="space-y-2 text-center md:text-left max-w-md">
              <span className={`text-xs font-extrabold uppercase tracking-widest ${
                isDarkMode ? "text-pink-400" : "text-indigo-600"
              }`}>
                Stay in the loop
              </span>
              <h2 className="text-3xl font-black">
                Join the Shopora Club
              </h2>
              <p className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                Get updates on new arrivals, exclusive offers, and VIP discounts directly to your inbox.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className={`flex-1 rounded-full px-5 py-3 text-xs font-medium outline-none transition-all shadow-inner ${
                  isDarkMode 
                    ? "bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:border-pink-500" 
                    : "bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-600"
                }`}
              />
              <Button type="submit" className={`rounded-full font-bold px-6 py-5 text-xs shadow-md ${
                isDarkMode 
                  ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30" 
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20"
              }`}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Product Details Dialog */}
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />

      {/* Footer */}
      <ShoppingFooter />

    </div>
  );
}

export default ShoppingHome;
