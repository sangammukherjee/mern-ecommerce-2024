import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useToast } from "../ui/use-toast";
import { Share2, DollarSign, Copy, Check, Sparkles, MessageCircle } from "lucide-react";

function ResellDialog({ open, setOpen, product }) {
  const { toast } = useToast();
  const [margin, setMargin] = useState("20");
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const basePrice = product?.salePrice > 0 ? product?.salePrice : product?.price;
  const marginNum = parseFloat(margin) || 0;
  const finalPriceToCustomer = (basePrice + marginNum).toFixed(2);
  const totalProfit = marginNum.toFixed(2);

  const shareText = `🔥 Exclusive Deal on LUXESTORE!\n\n*${product?.title}*\nPrice: $${finalPriceToCustomer}\n\nShop now before stock runs out: ${window.location.origin}/shop/listing?product=${product?._id}&ref=reseller`;

  function handleCopyShareLink() {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    toast({
      title: "Reseller Link Copied!",
      description: `Your custom reseller price is set to $${finalPriceToCustomer}. Your profit: $${totalProfit}`,
    });
    setTimeout(() => setCopied(false), 3000);
  }

  function handleWhatsAppShare() {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, "_blank");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md rounded-3xl p-6 bg-white shadow-2xl border-0">
        <DialogHeader>
          <DialogTitle className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Share2 className="w-5 h-5 text-indigo-600 bg-indigo-50 p-1 rounded-lg" />
            Meesho Style: Resell & Earn Profit
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Set your custom profit margin, share with your buyers, and earn money on every sale!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Product Thumbnail Info */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <img
              src={product?.image}
              alt={product?.title}
              className="w-14 h-14 object-cover rounded-xl"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{product?.title}</h4>
              <p className="text-xs text-slate-500">Wholesale Price: <strong className="text-slate-900">${basePrice}</strong></p>
            </div>
          </div>

          {/* Profit Margin Input */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              Set Your Profit Margin ($)
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="number"
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
                placeholder="20"
                className="pl-9 rounded-xl border-slate-200 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Price Calculation Summary */}
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Wholesale Base Price:</span>
              <span className="font-semibold text-slate-900">${basePrice}</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-bold">
              <span>Your Profit Earnings:</span>
              <span>+${totalProfit}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-indigo-200/60">
              <span>Customer Final Price:</span>
              <span className="text-indigo-600">${finalPriceToCustomer}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              onClick={handleCopyShareLink}
              variant="outline"
              className="rounded-xl border-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 py-5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy Share Link"}
            </Button>

            <Button
              onClick={handleWhatsAppShare}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 py-5 shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-4 h-4" /> Share on WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ResellDialog;
