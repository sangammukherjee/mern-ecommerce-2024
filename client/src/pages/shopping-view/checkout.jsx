import Address from "@/components/shopping-view/address";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createNewOrder, capturePayment } from "@/store/shop/order-slice";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Navigate, useNavigate, useOutletContext } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { CreditCard, Truck, ShieldCheck, CheckCircle2, Lock, Sparkles, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import ShoppingFooter from "@/components/shopping-view/footer";

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { approvalURL } = useSelector((state) => state.shopOrder);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const { isDarkMode } = useOutletContext() || {};
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const subtotal =
    cartItems && cartItems.items && cartItems.items.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  const shippingCost = shippingMethod === "express" ? 9.99 : shippingMethod === "overnight" ? 19.99 : 0;
  const discount = subtotal > 100 ? 15.00 : 0;
  const totalCartAmount = Math.max(0, subtotal + shippingCost - discount);

  function handlePlaceOrder() {
    if (!cartItems || !cartItems.items || cartItems.items.length === 0) {
      toast({
        title: "Your cart is empty",
        description: "Please add items to your cart before proceeding to checkout.",
        variant: "destructive",
      });
      return;
    }
    if (currentSelectedAddress === null) {
      toast({
        title: "Address Required",
        description: "Please select or add a shipping address to proceed.",
        variant: "destructive",
      });
      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price:
          singleCartItem?.salePrice > 0
            ? singleCartItem?.salePrice
            : singleCartItem?.price,
        quantity: singleCartItem?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phone: currentSelectedAddress?.phone,
        notes: currentSelectedAddress?.notes,
      },
      orderStatus: "pending",
      paymentMethod: paymentMethod,
      paymentStatus: "pending",
      totalAmount: totalCartAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };

    setIsPaymentStart(true);

    dispatch(createNewOrder(orderData)).then((data) => {
      if (data?.payload?.success) {
        const orderId = data?.payload?.orderId;
        sessionStorage.setItem("currentOrderId", JSON.stringify(orderId));

        if (paymentMethod === "paypal" && data?.payload?.approvalURL) {
          window.location.href = data.payload.approvalURL;
        } else {
          // Process transaction instantly for Card, UPI & Cash on Delivery!
          dispatch(
            capturePayment({
              paymentId: `pay_${paymentMethod}_${Date.now()}`,
              payerId: `payer_${user?.id || "user"}`,
              orderId: orderId,
            })
          ).then((captureRes) => {
            if (captureRes?.payload?.success) {
              if (user?.id) dispatch(fetchCartItems(user?.id));
              toast({
                title: "Order Confirmed & Paid! 🎉",
                description: `Payment via ${paymentMethod.toUpperCase()} successful. Order #${orderId?.slice(-6)} placed.`,
              });
              window.location.href = "/shop/payment-success";
            } else {
              toast({
                title: "Order Placed Successfully! 🎉",
                description: "Your order details have been recorded.",
              });
              navigate("/shop/account");
            }
          });
        }
      } else {
        setIsPaymentStart(false);
        toast({
          title: "Order Failed",
          description: "Something went wrong while placing your order.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0A0C14] text-white" : "bg-slate-50 text-slate-900"
    }`}>
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-8 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Shopora Checkout</span>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-1">Review & Complete Order</h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            256-Bit Encrypted Checkout
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        
        {/* Left Form Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Shipping Address */}
          <div className={`rounded-3xl border p-6 shadow-sm transition-colors duration-300 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
          }`}>
            <div className={`flex items-center gap-3 pb-4 border-b ${isDarkMode ? "border-slate-800" : "border-slate-100"}`}>
              <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">1</span>
              <h2 className="text-lg font-black">Shipping Address</h2>
            </div>
            <div className="pt-4">
              <Address
                selectedId={currentSelectedAddress}
                setCurrentSelectedAddress={setCurrentSelectedAddress}
                isDarkMode={isDarkMode}
              />
            </div>
          </div>

          {/* Step 2: Shipping Method */}
          <div className={`rounded-3xl border p-6 shadow-sm transition-colors duration-300 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
          }`}>
            <div className={`flex items-center gap-3 pb-4 border-b ${isDarkMode ? "border-slate-800" : "border-slate-100"}`}>
              <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">2</span>
              <h2 className="text-lg font-black">Shipping Method</h2>
            </div>
            <div className="pt-4 space-y-3">
              <label onClick={() => setShippingMethod("standard")} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                shippingMethod === "standard" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${shippingMethod === "standard" ? "border-indigo-600" : "border-slate-300 dark:border-slate-700"}`}>
                    {shippingMethod === "standard" && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold">Standard Delivery (3-5 Days)</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Free shipping on all orders over $50</div>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-500 uppercase">FREE</span>
              </label>

              <label onClick={() => setShippingMethod("express")} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                shippingMethod === "express" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${shippingMethod === "express" ? "border-indigo-600" : "border-slate-300 dark:border-slate-700"}`}>
                    {shippingMethod === "express" && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold">Express Delivery (1-2 Days)</div>
                    <div className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Guaranteed priority dispatch</div>
                  </div>
                </div>
                <span className="text-xs font-black">$9.99</span>
              </label>
            </div>
          </div>

          {/* Step 3: Payment Method */}
          <div className={`rounded-3xl border p-6 shadow-sm transition-colors duration-300 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
          }`}>
            <div className={`flex items-center gap-3 pb-4 border-b ${isDarkMode ? "border-slate-800" : "border-slate-100"}`}>
              <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">3</span>
              <h2 className="text-lg font-black">Payment Method</h2>
            </div>
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label onClick={() => setPaymentMethod("card")} className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "card" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-black">Credit / Debit Card</span>
                </div>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Visa, Mastercard, Amex, Discover</p>
              </label>

              <label onClick={() => setPaymentMethod("upi")} className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "upi" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  <span className="text-xs font-black">Instant UPI Payment</span>
                </div>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Google Pay, PhonePe, Paytm</p>
              </label>

              <label onClick={() => setPaymentMethod("paypal")} className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "paypal" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                  <span className="text-xs font-black">PayPal Express</span>
                </div>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Fast international checkout</p>
              </label>

              <label onClick={() => setPaymentMethod("cod")} className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "cod" 
                  ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm" 
                  : isDarkMode ? "border-slate-800 bg-slate-950/40" : "border-slate-200 bg-white"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-black">Cash on Delivery</span>
                </div>
                <p className={`text-[10px] font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Pay upon home delivery</p>
              </label>
            </div>
          </div>

        </div>

        {/* Right Summary Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`rounded-3xl border p-6 shadow-sm sticky top-24 transition-colors duration-300 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
          }`}>
            <h2 className={`text-lg font-black pb-4 border-b ${isDarkMode ? "border-slate-800" : "border-slate-100"}`}>Order Summary</h2>

            {/* Cart Items List */}
            <div className="py-4 space-y-4 max-h-72 overflow-y-auto pr-1">
              {cartItems && cartItems.items && cartItems.items.length > 0 ? (
                cartItems.items.map((item) => (
                  <UserCartItemsContent key={item.productId} cartItem={item} />
                ))
              ) : (
                <p className="text-xs font-semibold text-slate-400 text-center py-6">Your shopping bag is empty.</p>
              )}
            </div>

            <Separator className={isDarkMode ? "bg-slate-800 my-4" : "my-4"} />

            {/* Price Calculations */}
            <div className={`space-y-2.5 text-xs font-medium ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold">{shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-500 font-bold">
                  <span>Shopora Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <Separator className={isDarkMode ? "bg-slate-800 my-2" : "my-2"} />
              <div className="flex justify-between items-baseline text-base font-black pt-1">
                <span>Total Amount</span>
                <span className="text-xl text-indigo-500">${totalCartAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <Button
              onClick={handlePlaceOrder}
              disabled={isPaymentStart}
              className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-black py-6 rounded-2xl shadow-lg shadow-indigo-600/30 text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              {isPaymentStart ? "Processing Order..." : "Place Order Now"} <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

      </div>

      <ShoppingFooter />
    </div>
  );
}

export default ShoppingCheckout;
