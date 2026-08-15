import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./cart-items-content";
import { useState } from "react";
import { Truck, Tag, Lock, CheckCircle, Sparkles } from "lucide-react";
import { Input } from "../ui/input";
import { useToast } from "../ui/use-toast";

function UserCartWrapper({ cartItems, setOpenCartSheet }) {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");

  const freeShippingThreshold = 100;

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  const discountAmount = (totalCartAmount * discountPercent) / 100;
  const finalTotalAmount = Math.max(0, totalCartAmount - discountAmount);

  const amountNeededForFreeShipping = Math.max(
    0,
    freeShippingThreshold - totalCartAmount
  );
  const shippingProgress = Math.min(
    100,
    (totalCartAmount / freeShippingThreshold) * 100
  );

  function handleApplyPromoCode(e) {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();

    if (cleanCode === "LUXE15") {
      setDiscountPercent(15);
      setAppliedCode("LUXE15");
      toast({
        title: "Promo Code Applied!",
        description: "15% discount has been applied to your total.",
      });
    } else if (cleanCode === "WELCOME20") {
      setDiscountPercent(20);
      setAppliedCode("WELCOME20");
      toast({
        title: "Promo Code Applied!",
        description: "20% VIP discount applied to your order.",
      });
    } else {
      toast({
        title: "Invalid Promo Code",
        description: "Try using code LUXE15 or WELCOME20.",
        variant: "destructive",
      });
    }
  }

  return (
    <SheetContent className="sm:max-w-md flex flex-col justify-between p-6 bg-white overflow-y-auto">
      <div>
        <SheetHeader className="pb-4 border-b border-slate-200">
          <SheetTitle className="text-xl font-black text-slate-900 flex items-center justify-between">
            <span>Shopping Cart ({cartItems?.length || 0})</span>
          </SheetTitle>
        </SheetHeader>

        {/* Free Shipping Progress Bar */}
        <div className="mt-4 p-4 rounded-xl bg-indigo-50/80 border border-indigo-100 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
            <Truck className="w-4 h-4 text-indigo-600" />
            {amountNeededForFreeShipping === 0 ? (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> You've unlocked FREE Express Shipping!
              </span>
            ) : (
              <span>
                Add <strong className="text-indigo-600">${amountNeededForFreeShipping.toFixed(2)}</strong> more for FREE Shipping!
              </span>
            )}
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-500 rounded-full"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="mt-6 space-y-4 max-h-[350px] overflow-y-auto pr-1">
          {cartItems && cartItems.length > 0 ? (
            cartItems.map((item) => (
              <UserCartItemsContent key={item.productId} cartItem={item} />
            ))
          ) : (
            <div className="text-center py-12 space-y-3">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-slate-400 font-semibold text-sm">Your shopping cart is empty.</p>
            </div>
          )}
        </div>
      </div>

      {cartItems && cartItems.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-200 space-y-4">
          {/* Promo Code Form */}
          <form onSubmit={handleApplyPromoCode} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Promo Code (LUXE15)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="pl-9 h-10 rounded-xl text-xs uppercase"
              />
            </div>
            <Button type="submit" variant="outline" className="h-10 text-xs font-bold rounded-xl px-4">
              Apply
            </Button>
          </form>

          {appliedCode && (
            <div className="text-xs font-semibold text-emerald-600 flex justify-between bg-emerald-50 p-2 rounded-lg">
              <span>Code {appliedCode} (-{discountPercent}%) Applied</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          {/* Pricing Summary */}
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">${totalCartAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-slate-900">
                {amountNeededForFreeShipping === 0 ? "FREE" : "$9.99"}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount Saved</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t">
              <span>Order Total</span>
              <span className="text-indigo-600">${finalTotalAmount.toFixed(2)}</span>
            </div>
          </div>

          <Button
            onClick={() => {
              navigate("/shop/checkout");
              setOpenCartSheet(false);
            }}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Secure Checkout
          </Button>
        </div>
      )}
    </SheetContent>
  );
}

export default UserCartWrapper;
