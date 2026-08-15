import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { brandOptionsMap, categoryOptionsMap } from "@/config";
import { Badge } from "../ui/badge";
import { Star, ShoppingBag, Eye, Heart, Share2, Coins, Zap } from "lucide-react";
import { useState } from "react";
import ResellDialog from "./resell-dialog";
import { useToast } from "../ui/use-toast";
import { useNavigate } from "react-router-dom";

function ShoppingProductTile({
  product,
  handleGetProductDetails,
  handleAddtoCart,
  wishlist = [],
  setWishlist,
}) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [openResellModal, setOpenResellModal] = useState(false);

  const isWishlisted = wishlist?.some((item) => item._id === product?._id);

  function handleBuyNow(e) {
    if (e) e.stopPropagation();
    handleAddtoCart(product?._id, product?.totalStock);
    navigate("/shop/checkout");
  }

  function handleToggleWishlist(e) {
    e.stopPropagation();
    if (!setWishlist) return;

    if (isWishlisted) {
      setWishlist((prev) => prev.filter((item) => item._id !== product._id));
      toast({
        title: "Removed from Wishlist",
        description: "Item removed from your saved favorites.",
      });
    } else {
      setWishlist((prev) => [...prev, product]);
      toast({
        title: "Added to Wishlist!",
        description: "Saved to your favorites list.",
      });
    }
  }

  function handleOpenResell(e) {
    e.stopPropagation();
    setOpenResellModal(true);
  }

  const discountPercent =
    product?.price > 0 && product?.salePrice > 0
      ? Math.round(((product.price - product.salePrice) / product.price) * 100)
      : 0;

  const superCoinsEarned = Math.round((product?.price || 100) * 0.1);

  return (
    <>
      <Card className="w-full max-w-sm mx-auto group overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:border-slate-400/80 dark:hover:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-300 rounded-2xl flex flex-col justify-between bg-white dark:bg-slate-900 text-slate-900 dark:text-white relative">
        <div
          className="cursor-pointer flex-1"
          onClick={() => handleGetProductDetails(product?._id)}
        >
          <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
            <img
              src={product?.image}
              alt={product?.title}
              className="w-full h-[280px] object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
            />
            
            {/* Quick View Hover Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white font-semibold px-4 py-2 rounded-full text-xs shadow-lg backdrop-blur-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <Eye className="w-3.5 h-3.5" /> Quick View
              </span>
            </div>

            {/* Left Top Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
              {product?.totalStock === 0 ? (
                <Badge className="bg-rose-500 hover:bg-rose-600 text-white font-medium px-2.5 py-1 rounded-lg text-xs shadow-md">
                  Out Of Stock
                </Badge>
              ) : product?.totalStock < 10 ? (
                <Badge className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-2.5 py-1 rounded-lg text-xs shadow-md">
                  {`Only ${product?.totalStock} Left`}
                </Badge>
              ) : product?.salePrice > 0 ? (
                <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-2.5 py-1 rounded-lg text-xs shadow-md">
                  {`-${discountPercent}% OFF`}
                </Badge>
              ) : null}

              {/* Flipkart SuperCoins Badge */}
              <Badge className="bg-amber-500/90 text-slate-950 font-extrabold px-2 py-0.5 rounded-md text-[10px] shadow-sm flex items-center gap-1">
                <Coins className="w-3 h-3 fill-amber-950" /> Earn {superCoinsEarned} Coins
              </Badge>
            </div>

            {/* Right Top Wishlist & Meesho Resell Buttons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
              <button
                onClick={handleToggleWishlist}
                className="w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 hover:bg-white text-slate-700 dark:text-slate-200 shadow-md backdrop-blur-md flex items-center justify-center transition-all hover:scale-110"
                title="Save to Wishlist"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isWishlisted ? "fill-rose-500 text-rose-500" : "text-slate-600 dark:text-slate-300"
                  }`}
                />
              </button>

              <button
                onClick={handleOpenResell}
                className="w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md flex items-center justify-center transition-all hover:scale-110"
                title="Meesho Style: Resell & Earn Margin"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <CardContent className="p-5">
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < (product?.averageReview || 4.5)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-slate-200 text-slate-200 dark:fill-slate-800 dark:text-slate-800"
                  }`}
                />
              ))}
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-1 font-medium">
                ({product?.averageReview || 4.8})
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-pink-400 transition-colors">
              {product?.title}
            </h2>

            <div className="flex justify-between items-center mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              <span>{categoryOptionsMap[product?.category] || product?.category}</span>
              <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300">
                {brandOptionsMap[product?.brand] || product?.brand}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              {product?.salePrice > 0 ? (
                <>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                    ${product?.salePrice}
                  </span>
                  <span className="text-sm font-medium line-through text-slate-400">
                    ${product?.price}
                  </span>
                </>
              ) : (
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                  ${product?.price}
                </span>
              )}
            </div>
          </CardContent>
        </div>

        <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
          {product?.totalStock === 0 ? (
            <Button className="col-span-2 bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed rounded-xl py-4 font-semibold">
              Out Of Stock
            </Button>
          ) : (
            <>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddtoCart(product?._id, product?.totalStock);
                }}
                variant="outline"
                className="border-slate-300 dark:border-slate-700 hover:border-indigo-600 dark:hover:border-pink-500 text-slate-800 dark:text-white rounded-xl py-4 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-indigo-600 dark:text-pink-400" /> Cart
              </Button>

              <Button
                onClick={handleBuyNow}
                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-pink-600 dark:hover:bg-pink-500 text-white rounded-xl py-4 font-black text-xs shadow-md shadow-indigo-600/25 flex items-center justify-center gap-1.5 transition-all hover:scale-105"
              >
                <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> BUY NOW
              </Button>
            </>
          )}
        </CardFooter>
      </Card>

      <ResellDialog open={openResellModal} setOpen={setOpenResellModal} product={product} />
    </>
  );
}

export default ShoppingProductTile;
