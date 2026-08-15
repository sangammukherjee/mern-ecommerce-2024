import { ShoppingBag, LogOut, Menu, ShoppingCart, UserCog, Sparkles, Plus, Heart, Coins, Flame, Sun, Moon } from "lucide-react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { shoppingViewHeaderMenuItems } from "@/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { logoutUser } from "@/store/auth-slice";
import UserCartWrapper from "./cart-wrapper";
import SellProductDialog from "./sell-product-dialog";
import WishlistDrawer from "./wishlist-drawer";
import { useEffect, useState } from "react";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Label } from "../ui/label";

function MenuItems({ isDarkMode }) {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  function handleNavigate(getCurrentMenuItem) {
    sessionStorage.removeItem("filters");
    const currentFilter =
      getCurrentMenuItem.id !== "home" &&
      getCurrentMenuItem.id !== "products" &&
      getCurrentMenuItem.id !== "search"
        ? {
            category: [getCurrentMenuItem.id],
          }
        : null;

    if (currentFilter !== null) {
      sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    }
  }

  return (
    <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
      {shoppingViewHeaderMenuItems.map((menuItem) => {
        const targetPath =
          menuItem.id !== "home" &&
          menuItem.id !== "products" &&
          menuItem.id !== "search"
            ? `/shop/listing?category=${menuItem.id}`
            : menuItem.path;

        return (
          <Link
            key={menuItem.id}
            to={targetPath}
            onClick={() => handleNavigate(menuItem)}
            className={`text-xs md:text-sm font-semibold cursor-pointer transition-colors px-1 py-1 relative group ${
              isDarkMode ? "text-slate-300 hover:text-white" : "text-slate-700 hover:text-indigo-600"
            }`}
          >
            {menuItem.label}
            {menuItem.id === "offers" && (
              <span className="ml-1 bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase">
                HOT
              </span>
            )}
            <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
              isDarkMode ? "bg-pink-500" : "bg-indigo-600"
            }`} />
          </Link>
        );
      })}
    </nav>
  );
}

function HeaderRightContent({ setOpenSellModal, wishlist, setWishlist, isDarkMode, setIsDarkMode }) {
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const [openWishlistSheet, setOpenWishlistSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
  }

  useEffect(() => {
    if (user?.id) dispatch(fetchCartItems(user?.id));
  }, [dispatch, user]);

  const totalCartCount = cartItems?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <div className="flex lg:items-center lg:flex-row flex-col gap-3">
      {/* Dark / Light Mode Toggle Button */}
      <Button
        onClick={() => setIsDarkMode(!isDarkMode)}
        variant="outline"
        size="icon"
        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className={`rounded-full transition-all hover:scale-105 ${
          isDarkMode
            ? "border-slate-700 bg-slate-900 text-amber-400 hover:bg-slate-800 shadow-md shadow-amber-500/10"
            : "border-slate-200 bg-white text-indigo-600 hover:bg-indigo-50 shadow-sm"
        }`}
      >
        {isDarkMode ? <Sun className="w-4 h-4 animate-spin-slow" /> : <Moon className="w-4 h-4 text-indigo-600" />}
        <span className="sr-only">Toggle theme</span>
      </Button>

      {/* Sell Your Product Button */}
      <Button
        onClick={() => setOpenSellModal(true)}
        className={`rounded-xl font-bold px-3.5 py-2 text-xs flex items-center gap-1.5 transition-all hover:scale-105 ${
          isDarkMode
            ? "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-md shadow-purple-600/20"
            : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20"
        }`}
      >
        <Plus className="w-4 h-4" /> Sell Product
      </Button>

      {/* Wishlist Button */}
      <Sheet open={openWishlistSheet} onOpenChange={setOpenWishlistSheet}>
        <Button
          onClick={() => setOpenWishlistSheet(true)}
          variant="outline"
          size="icon"
          className={`relative rounded-full transition-all ${
            isDarkMode
              ? "border-slate-700 bg-slate-900 text-pink-400 hover:bg-slate-800"
              : "border-slate-300 hover:border-rose-500 hover:bg-rose-50 text-rose-500"
          }`}
        >
          <Heart className="w-4 h-4" />
          {wishlist?.length > 0 && (
            <span className={`absolute -top-1.5 -right-1.5 text-white font-extrabold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md ${
              isDarkMode ? "bg-pink-500" : "bg-rose-500"
            }`}>
              {wishlist.length}
            </span>
          )}
          <span className="sr-only">Wishlist</span>
        </Button>
        <WishlistDrawer
          wishlist={wishlist}
          setWishlist={setWishlist}
          user={user}
          setOpenWishlistSheet={setOpenWishlistSheet}
        />
      </Sheet>

      {/* Cart Button */}
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="outline"
          size="icon"
          className={`relative rounded-full transition-all ${
            isDarkMode
              ? "border-slate-700 bg-slate-900 text-purple-400 hover:bg-slate-800"
              : "border-slate-300 hover:border-indigo-600 hover:bg-indigo-50 text-slate-800"
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {totalCartCount > 0 && (
            <span className={`absolute -top-1.5 -right-1.5 text-white font-extrabold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse ${
              isDarkMode ? "bg-purple-600" : "bg-indigo-600"
            }`}>
              {totalCartCount}
            </span>
          )}
          <span className="sr-only">User cart</span>
        </Button>
        <UserCartWrapper
          setOpenCartSheet={setOpenCartSheet}
          cartItems={
            cartItems && cartItems.items && cartItems.items.length > 0
              ? cartItems.items
              : []
          }
        />
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className={`bg-slate-900 cursor-pointer ring-2 transition-all ${
            isDarkMode ? "ring-purple-500/40 hover:ring-purple-500" : "ring-indigo-500/30 hover:ring-indigo-500"
          }`}>
            <AvatarFallback className="bg-slate-900 text-white font-bold text-sm">
              {user?.userName ? user.userName[0].toUpperCase() : "U"}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" className={`w-56 rounded-xl shadow-xl p-2 ${
          isDarkMode ? "border-slate-800 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-900"
        }`}>
          <DropdownMenuLabel className={`font-semibold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            {user?.userName}
            <span className={`block text-xs font-normal mt-0.5 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>{user?.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className={isDarkMode ? "bg-slate-800" : "bg-slate-100"} />
          <DropdownMenuItem
            asChild
            className={`cursor-pointer rounded-lg ${
              isDarkMode ? "text-slate-300 hover:text-white hover:bg-slate-800" : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50"
            }`}
          >
            <Link to="/shop/account" className="flex items-center w-full">
              <UserCog className={`mr-2 h-4 w-4 ${isDarkMode ? "text-purple-400" : "text-indigo-600"}`} />
              Account Dashboard
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className={isDarkMode ? "bg-slate-800" : "bg-slate-100"} />
          <DropdownMenuItem
            onClick={handleLogout}
            className={`cursor-pointer rounded-lg ${
              isDarkMode ? "text-rose-400 hover:bg-rose-950/40" : "text-rose-600 hover:bg-rose-50"
            }`}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function ShoppingHeader({ wishlist, setWishlist, isDarkMode, setIsDarkMode }) {
  const [openSellModal, setOpenSellModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/shop/search?keyword=${encodeURIComponent(searchQuery.trim())}`);
    }
  }

  return (
    <div className={`sticky top-0 z-50 w-full transition-colors duration-300 border-b ${
      isDarkMode 
        ? "bg-[#0B0D17] border-slate-800/80 shadow-lg text-white" 
        : "bg-white border-slate-200/80 shadow-sm text-slate-900"
    }`}>
      {/* Top Banner Ticker */}
      <div className={`text-[11px] font-bold py-1.5 px-4 text-center tracking-wider overflow-hidden border-b flex items-center justify-center gap-2 ${
        isDarkMode ? "bg-slate-950 text-slate-300 border-slate-800" : "bg-slate-900 text-white border-slate-800"
      }`}>
        <span className="bg-rose-600 text-white text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-widest flex items-center gap-1">
          <Flame className="w-3 h-3 fill-white" /> Shopora Fest
        </span>
        <span>Get Extra 15% Off on First Order | Code: <strong className="text-amber-400">SHOPORA15</strong></span>
      </div>

      <header className="w-full">
        {/* Main Nav Header */}
        <div className="flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto gap-4 md:gap-8">
          
          {/* Logo */}
          <Link to="/shop/home" className="flex items-center gap-2 group shrink-0">
            {isDarkMode && (
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-600/40 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-4 h-4" />
              </div>
            )}
            <span className={`font-black text-2xl tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Shopora<span className={`font-black ${isDarkMode ? "text-pink-500" : "text-indigo-600"}`}>.</span>
            </span>
          </Link>

          {/* Pill Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchSubmit}
              className={`w-full rounded-full py-2 pl-4 pr-10 text-xs font-medium outline-none transition-all ${
                isDarkMode
                  ? "bg-[#141724] border border-slate-800 focus:border-purple-500 focus:bg-[#181C2E] text-white placeholder:text-slate-500"
                  : "bg-slate-100/80 border border-slate-200 focus:border-indigo-500 focus:bg-white text-slate-800 placeholder:text-slate-400"
              }`}
            />
            <button 
              onClick={() => searchQuery.trim() && navigate(`/shop/search?keyword=${encodeURIComponent(searchQuery.trim())}`)}
              className="absolute right-3 text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <Sparkles className={`w-4 h-4 ${isDarkMode ? "text-purple-400" : "text-indigo-500"}`} />
            </button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className={`lg:hidden rounded-xl ${
                isDarkMode ? "border-slate-800 bg-slate-900 text-white" : "border-slate-300"
              }`}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle header menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className={`w-full max-w-xs p-6 ${
              isDarkMode ? "bg-slate-950 text-white border-slate-800" : "bg-white text-slate-900"
            }`}>
              <Link to="/shop/home" className={`mb-6 block font-black text-xl border-b pb-4 ${
                isDarkMode ? "text-white border-slate-800" : "text-slate-900"
              }`}>
                Shopora<span className={isDarkMode ? "text-pink-500" : "text-indigo-600"}>.</span>
              </Link>
              <MenuItems isDarkMode={isDarkMode} />
              <div className="mt-8 border-t pt-4">
                <HeaderRightContent 
                  setOpenSellModal={setOpenSellModal} 
                  wishlist={wishlist} 
                  setWishlist={setWishlist} 
                  isDarkMode={isDarkMode} 
                  setIsDarkMode={setIsDarkMode} 
                />
              </div>
            </SheetContent>
          </Sheet>

          <div className="hidden lg:block">
            <HeaderRightContent 
              setOpenSellModal={setOpenSellModal} 
              wishlist={wishlist} 
              setWishlist={setWishlist} 
              isDarkMode={isDarkMode} 
              setIsDarkMode={setIsDarkMode} 
            />
          </div>

          <SellProductDialog open={openSellModal} setOpen={setOpenSellModal} />
        </div>

        {/* Sub-Header Categories Bar */}
        <div className={`hidden lg:block border-t py-2 ${
          isDarkMode ? "border-slate-800/60 bg-[#0E101D]" : "border-slate-100 bg-slate-50/50"
        }`}>
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
            <MenuItems isDarkMode={isDarkMode} />
          </div>
        </div>
      </header>
    </div>
  );
}

export default ShoppingHeader;
