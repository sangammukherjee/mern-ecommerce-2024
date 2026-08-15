import { useSelector } from "react-redux";
import { Badge } from "../ui/badge";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { CheckCircle2, Clock, Truck, PackageCheck, MapPin } from "lucide-react";

function ShoppingOrderDetailsView({ orderDetails }) {
  const { user } = useSelector((state) => state.auth);

  const steps = [
    { label: "Order Placed", date: orderDetails?.orderDate?.split("T")[0] || "Today", completed: true },
    { label: "Processing", date: "In Progress", completed: orderDetails?.orderStatus !== "pending" },
    { label: "Shipped", date: "Est. 2-3 Days", completed: orderDetails?.orderStatus === "inShipping" || orderDetails?.orderStatus === "delivered" },
    { label: "Out for Delivery", date: "Est. 3-4 Days", completed: orderDetails?.orderStatus === "delivered" },
    { label: "Delivered", date: "Est. 5 Days", completed: orderDetails?.orderStatus === "delivered" },
  ];

  return (
    <DialogContent className="sm:max-w-[650px] rounded-3xl p-6 overflow-hidden">
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Track Order</span>
            <h2 className="text-xl font-black text-slate-900 mt-0.5">Order #{orderDetails?._id?.slice(-8).toUpperCase()}</h2>
          </div>
          <Badge
            className={`py-1.5 px-4 font-bold text-xs rounded-full ${
              orderDetails?.orderStatus === "delivered"
                ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                : orderDetails?.orderStatus === "inShipping"
                ? "bg-blue-100 text-blue-700 border-blue-200"
                : "bg-amber-100 text-amber-700 border-amber-200"
            }`}
          >
            {orderDetails?.orderStatus?.toUpperCase() || "PROCESSING"}
          </Badge>
        </div>

        {/* Visual Timeline Stepper matching Shopora Mockup Image 2 */}
        <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">Delivery Progress</h3>
          <div className="relative flex items-center justify-between">
            {/* Background line */}
            <div className="absolute left-0 top-3 w-full h-1 bg-slate-200 -z-0" />
            
            {steps.map((step, idx) => (
              <div key={step.label} className="relative z-10 flex flex-col items-center text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step.completed
                    ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                    : "bg-white border-2 border-slate-300 text-slate-400"
                }`}>
                  {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`text-[11px] font-extrabold mt-2 ${step.completed ? "text-slate-900" : "text-slate-400"}`}>
                  {step.label}
                </span>
                <span className="text-[9px] text-slate-400 font-medium">{step.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Items Summary List */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Items Ordered</h3>
          <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1">
            {orderDetails?.cartItems && orderDetails?.cartItems.length > 0
              ? orderDetails?.cartItems.map((item) => (
                  <div key={item.productId || item.title} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.title} className="w-10 h-10 object-cover rounded-lg" />
                      <div>
                        <div className="font-bold text-slate-900">{item.title}</div>
                        <div className="text-[10px] text-slate-400">Qty: {item.quantity}</div>
                      </div>
                    </div>
                    <span className="font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))
              : null}
          </div>
        </div>

        <Separator />

        {/* Address & Payment Grid */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="font-black text-slate-900 block mb-1">Shipping Address</span>
            <div className="text-slate-600 font-medium leading-relaxed">
              <div>{user?.userName}</div>
              <div>{orderDetails?.addressInfo?.address}</div>
              <div>{orderDetails?.addressInfo?.city}, {orderDetails?.addressInfo?.pincode}</div>
              <div>Ph: {orderDetails?.addressInfo?.phone}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="font-black text-slate-900 block mb-1">Payment & Total</span>
            <div className="text-slate-600 font-medium leading-relaxed space-y-1">
              <div>Method: <strong className="text-slate-800 uppercase">{orderDetails?.paymentMethod}</strong></div>
              <div>Status: <strong className="text-emerald-600 uppercase">{orderDetails?.paymentStatus}</strong></div>
              <div className="text-sm font-black text-indigo-600 pt-1">Total: ${orderDetails?.totalAmount?.toFixed(2)}</div>
            </div>
          </div>
        </div>

      </div>
    </DialogContent>
  );
}

export default ShoppingOrderDetailsView;
