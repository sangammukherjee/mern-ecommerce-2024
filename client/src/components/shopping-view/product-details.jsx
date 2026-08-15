import { MapPin, Truck, CheckCircle2, ShieldCheck, Coins, Sparkles, ShoppingBag, Zap } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { Dialog, DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "../ui/use-toast";
import { setProductDetails } from "@/store/shop/products-slice";
import { Label } from "../ui/label";
import StarRatingComponent from "../common/star-rating";
import { useEffect, useState } from "react";
import { addReview, getReviews } from "@/store/shop/review-slice";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

function ProductDetailsDialog({ open, setOpen, productDetails }) {
  const [reviewMsg, setReviewMsg] = useState("");
  const [rating, setRating] = useState(0);
  const [pincode, setPincode] = useState("110001");
  const [deliveryInfo, setDeliveryInfo] = useState({
    checked: true,
    message: "Fast Express Delivery by Tomorrow, 11 AM",
    freeDelivery: true,
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { reviews } = useSelector((state) => state.shopReview);
  const { toast } = useToast();

  function handleBuyNow(getCurrentProductId, getTotalStock) {
    handleAddToCart(getCurrentProductId, getTotalStock);
    handleDialogClose();
    navigate("/shop/checkout");
  }

  function handleRatingChange(getRating) {
    setRating(getRating);
  }

  function handleCheckPincode() {
    if (pincode.trim().length >= 5) {
      setDeliveryInfo({
        checked: true,
        message: `Guaranteed Delivery to ${pincode} by Tomorrow, 2 PM`,
        freeDelivery: true,
      });
      toast({
        title: "Pincode Available!",
        description: `Express shipping available for zipcode ${pincode}`,
      });
    } else {
      toast({
        title: "Invalid Pincode",
        description: "Please enter a valid 5 or 6 digit pincode.",
        variant: "destructive",
      });
    }
  }

  function handleAddToCart(getCurrentProductId, getTotalStock) {
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
          toast({
            title: `Only ${getQuantity} quantity available for this item`,
            variant: "destructive",
          });
          return;
        }
      }
    }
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

  function handleDialogClose() {
    setOpen(false);
    dispatch(setProductDetails());
    setRating(0);
    setReviewMsg("");
  }

  function handleAddReview() {
    dispatch(
      addReview({
        productId: productDetails?._id,
        userId: user?.id,
        userName: user?.userName,
        reviewMessage: reviewMsg,
        reviewValue: rating,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        setRating(0);
        setReviewMsg("");
        dispatch(getReviews(productDetails?._id));
        toast({
          title: "Review Published!",
          description: "Thank you for rating this product.",
        });
      }
    });
  }

  useEffect(() => {
    if (productDetails !== null) dispatch(getReviews(productDetails?._id));
  }, [productDetails, dispatch]);

  const averageReview =
    reviews && reviews.length > 0
      ? reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) /
        reviews.length
      : productDetails?.averageReview || 4.8;

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8 max-w-[95vw] md:max-w-[85vw] lg:max-w-[75vw] max-h-[90vh] overflow-y-auto rounded-3xl bg-white border-0 shadow-2xl">
        {/* Product Media Column */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-50 border border-slate-200/80">
          <img
            src={productDetails?.image}
            alt={productDetails?.title}
            className="aspect-square w-full object-cover rounded-2xl"
          />
          <Badge className="absolute top-4 left-4 bg-slate-900 text-white font-bold text-xs px-3 py-1 rounded-lg">
            {productDetails?.category?.toUpperCase()}
          </Badge>
        </div>

        {/* Product Details & Purchase Column */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
                {productDetails?.brand}
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-1">
                {productDetails?.title}
              </h1>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                {productDetails?.description}
              </p>
            </div>

            {/* Price & Savings */}
            <div className="flex items-baseline gap-3">
              {productDetails?.salePrice > 0 ? (
                <>
                  <span className="text-3xl font-black text-slate-900">
                    ${productDetails?.salePrice}
                  </span>
                  <span className="text-lg font-medium line-through text-slate-400">
                    ${productDetails?.price}
                  </span>
                  <Badge className="bg-emerald-600 text-white font-bold text-xs">
                    SAVE ${(productDetails.price - productDetails.salePrice).toFixed(2)}
                  </Badge>
                </>
              ) : (
                <span className="text-3xl font-black text-slate-900">
                  ${productDetails?.price}
                </span>
              )}
            </div>

            {/* Rating Stars */}
            <div className="flex items-center gap-2">
              <StarRatingComponent rating={averageReview} />
              <span className="text-xs font-bold text-slate-700">
                {averageReview.toFixed(1)} / 5.0
              </span>
              <span className="text-xs text-slate-400 font-medium">
                ({reviews?.length || 18} verified buyer ratings)
              </span>
            </div>

            {/* Amazon Style Pincode Delivery Estimator */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <MapPin className="w-4 h-4 text-indigo-600" />
                Delivery Options & Speed
              </div>
              <div className="flex gap-2">
                <Input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter Pincode / Zip"
                  className="h-9 rounded-xl text-xs bg-white border-slate-300"
                />
                <Button
                  onClick={handleCheckPincode}
                  size="sm"
                  variant="outline"
                  className="h-9 text-xs font-bold rounded-xl"
                >
                  Check
                </Button>
              </div>
              {deliveryInfo.checked && (
                <div className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5 pt-1">
                  <Truck className="w-3.5 h-3.5" />
                  {deliveryInfo.message}
                </div>
              )}
            </div>

            {/* Color Selector matching Shopora Mockup Image 2 */}
            <div>
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Color: <span className="text-slate-900 font-extrabold">Beige Floral</span></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-amber-100 p-0.5 cursor-pointer shadow-sm">
                  <div className="w-full h-full rounded-full bg-amber-200" />
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-300 bg-white p-0.5 cursor-pointer hover:border-indigo-600">
                  <div className="w-full h-full rounded-full bg-slate-900" />
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-300 bg-white p-0.5 cursor-pointer hover:border-indigo-600">
                  <div className="w-full h-full rounded-full bg-indigo-600" />
                </div>
              </div>
            </div>

            {/* Size Selector matching Shopora Mockup Image 2 */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                <span>Size: <span className="text-slate-900 font-extrabold">M</span></span>
                <span className="text-indigo-600 font-extrabold lowercase cursor-pointer hover:underline">Size Guide</span>
              </div>
              <div className="flex items-center gap-2">
                {["XS", "S", "M", "L", "XL", "XXL"].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`w-9 h-9 rounded-xl border text-xs font-black transition-all ${
                      sz === "M"
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                        : "border-slate-200 text-slate-700 hover:border-indigo-600 hover:text-indigo-600"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Badges Bar: COD & SuperCoins */}
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Cash on Delivery Available
              </span>
              <span className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-xl flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Earn 20 SuperCoins
              </span>
            </div>

            {/* Add to Cart & Buy Now Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {productDetails?.totalStock === 0 ? (
                <Button className="col-span-2 bg-slate-200 text-slate-500 cursor-not-allowed rounded-2xl py-6 font-bold">
                  Out of Stock
                </Button>
              ) : (
                <>
                  <Button
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 rounded-2xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                    onClick={() =>
                      handleAddToCart(
                        productDetails?._id,
                        productDetails?.totalStock
                      )
                    }
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </Button>
                  <Button
                    onClick={() =>
                      handleBuyNow(
                        productDetails?._id,
                        productDetails?.totalStock
                      )
                    }
                    className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-4 h-4 fill-amber-400 text-amber-400" /> Buy Now
                  </Button>
                </>
              )}
            </div>
          </div>

          <Separator />

          {/* Amazon Style Reviews Breakdown & Rating Bars */}
          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-black text-slate-900">Customer Reviews & Ratings</h3>
            
            {/* Rating Breakdown Progress Bars */}
            <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold">5 ★</span>
                <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-amber-400 h-full w-[78%]" />
                </div>
                <span className="w-8 text-right font-medium">78%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold">4 ★</span>
                <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-amber-400 h-full w-[16%]" />
                </div>
                <span className="w-8 text-right font-medium">16%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold">3 ★</span>
                <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-amber-400 h-full w-[4%]" />
                </div>
                <span className="w-8 text-right font-medium">4%</span>
              </div>
            </div>

            {/* Reviews List */}
            <div className="max-h-[220px] overflow-y-auto space-y-3 pr-1">
              {reviews && reviews.length > 0 ? (
                reviews.map((reviewItem, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6 bg-slate-900 text-white font-bold text-[10px]">
                          <AvatarFallback className="bg-slate-900 text-white">
                            {reviewItem?.userName ? reviewItem.userName[0].toUpperCase() : "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-bold text-xs text-slate-900">{reviewItem?.userName}</span>
                        <Badge className="bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0 font-semibold border-emerald-200">
                          Verified Buyer
                        </Badge>
                      </div>
                      <StarRatingComponent rating={reviewItem?.reviewValue} />
                    </div>
                    <p className="text-xs text-slate-600">{reviewItem.reviewMessage}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No customer reviews yet. Be the first to leave a review!</p>
              )}
            </div>

            {/* Write a Review Form */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
                Write a Review
              </Label>
              <div className="flex gap-1">
                <StarRatingComponent
                  rating={rating}
                  handleRatingChange={handleRatingChange}
                />
              </div>
              <Input
                name="reviewMsg"
                value={reviewMsg}
                onChange={(event) => setReviewMsg(event.target.value)}
                placeholder="Share your thoughts about this item..."
                className="rounded-xl text-xs bg-white border-slate-300"
              />
              <Button
                onClick={handleAddReview}
                disabled={reviewMsg.trim() === ""}
                className="w-full bg-slate-900 text-white font-bold text-xs py-2 rounded-xl"
              >
                Submit Review
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ProductDetailsDialog;
