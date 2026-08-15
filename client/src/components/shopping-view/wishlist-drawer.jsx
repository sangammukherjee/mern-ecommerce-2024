import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import { Heart, ShoppingBag, Trash2, Sparkles } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "../ui/use-toast";

function WishlistDrawer({ wishlist, setWishlist, user, setOpenWishlistSheet }) {
  const dispatch = useDispatch();
  const { toast } = useToast();

  function handleRemoveWishlist(productId) {
    setWishlist((prev) => prev.filter((item) => item._id !== productId));
    toast({
      title: "Removed from Wishlist",
      description: "Item removed from your saved favorites.",
    });
  }

  function handleMoveToCart(product) {
    dispatch(
      addToCart({
        userId: user?.id,
        productId: product._id,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Moved to Cart!",
          description: `${product.title} has been moved to your shopping bag.`,
        });
        handleRemoveWishlist(product._id);
      }
    });
  }

  return (
    <SheetContent className="sm:max-w-md flex flex-col justify-between p-6 bg-white overflow-y-auto">
      <div>
        <SheetHeader className="pb-4 border-b border-slate-200">
          <SheetTitle className="text-xl font-black text-slate-900 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              Your Wishlist ({wishlist?.length || 0})
            </span>
          </SheetTitle>
        </SheetHeader>

        {/* Wishlist Items List */}
        <div className="mt-6 space-y-4 max-h-[500px] overflow-y-auto pr-1">
          {wishlist && wishlist.length > 0 ? (
            wishlist.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 bg-slate-50/80 hover:shadow-sm transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-xl bg-white"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                  <span className="text-sm font-black text-slate-900 block mt-0.5">
                    ${item.salePrice > 0 ? item.salePrice : item.price}
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      onClick={() => handleMoveToCart(item)}
                      size="sm"
                      className="h-7 text-[11px] bg-slate-900 hover:bg-indigo-600 text-white rounded-lg font-semibold px-2.5"
                    >
                      <ShoppingBag className="w-3 h-3 mr-1" /> Move to Cart
                    </Button>
                    <Button
                      onClick={() => handleRemoveWishlist(item._id)}
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 space-y-3">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-slate-400 font-semibold text-sm">Your wishlist is empty.</p>
              <p className="text-xs text-slate-400">Click the heart icon on any product to save it for later!</p>
            </div>
          )}
        </div>
      </div>
    </SheetContent>
  );
}

export default WishlistDrawer;
