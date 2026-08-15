import { useState, useRef } from "react";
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
import { Textarea } from "../ui/textarea";
import { useToast } from "../ui/use-toast";
import { useDispatch } from "react-redux";
import { fetchAllFilteredProducts } from "@/store/shop/products-slice";
import { UploadCloud, Plus, Image as ImageIcon, Sparkles, X } from "lucide-react";
import axios from "axios";

function SellProductDialog({ open, setOpen }) {
  const dispatch = useDispatch();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "men",
    brand: "nike",
    price: "",
    salePrice: "",
    totalStock: "10",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleImageFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  function handleRemoveImage() {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmitProduct(e) {
    e.preventDefault();

    if (!formData.title || !formData.price || !formData.category || !formData.brand) {
      toast({
        title: "Missing Information",
        description: "Please fill in title, category, brand, and price.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    let finalImageUrl = imagePreview || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";

    // If an image file was selected, upload via image-upload API endpoint
    if (imageFile) {
      try {
        setIsUploading(true);
        const uploadData = new FormData();
        uploadData.append("my_file", imageFile);
        const res = await axios.post("http://localhost:5000/api/admin/products/upload-image", uploadData);
        if (res.data?.success && res.data?.result?.url) {
          finalImageUrl = res.data.result.url;
        }
      } catch (err) {
        console.warn("Image upload failed, using local preview:", err.message);
      } finally {
        setIsUploading(false);
      }
    }

    try {
      const payload = {
        title: formData.title,
        description: formData.description || `High quality ${formData.category} item listed by seller.`,
        category: formData.category,
        brand: formData.brand,
        price: parseFloat(formData.price),
        salePrice: formData.salePrice ? parseFloat(formData.salePrice) : 0,
        totalStock: parseInt(formData.totalStock || "10", 10),
        image: finalImageUrl,
        averageReview: 4.8,
      };

      const response = await axios.post("http://localhost:5000/api/admin/products/add", payload);

      if (response.data?.success) {
        toast({
          title: "🎉 Product Listed Live!",
          description: `Your item '${formData.title}' is now published and available for buyers to purchase on the store!`,
        });

        // Refresh live product store list
        dispatch(
          fetchAllFilteredProducts({
            filterParams: {},
            sortParams: "price-lowtohigh",
          })
        );

        // Reset Form & Close Dialog
        setFormData({
          title: "",
          description: "",
          category: "men",
          brand: "nike",
          price: "",
          salePrice: "",
          totalStock: "10",
        });
        setImageFile(null);
        setImagePreview("");
        setOpen(false);
      }
    } catch (err) {
      console.error("Listing creation error:", err);
      toast({
        title: "Failed to list product",
        description: "An error occurred while publishing your product.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl p-6 bg-white shadow-2xl border-0">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Plus className="w-6 h-6 text-indigo-600 bg-indigo-50 p-1 rounded-lg" />
            Sell Your Product on LUXESTORE
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            List your merchandise on our marketplace in seconds. Items are instantly published live to the catalog!
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmitProduct} className="space-y-4 pt-2">
          {/* Image Upload Area */}
          <div>
            <Label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
              Product Image
            </Label>
            <div className="border-2 border-dashed border-slate-200 hover:border-indigo-500 rounded-2xl p-4 text-center transition-colors bg-slate-50 relative">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
                id="seller-image-upload"
              />

              {imagePreview ? (
                <div className="relative group">
                  <img
                    src={imagePreview}
                    alt="Product Preview"
                    className="w-full h-40 object-cover rounded-xl shadow-md"
                  />
                  <Button
                    type="button"
                    onClick={handleRemoveImage}
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 rounded-full w-8 h-8 opacity-90 hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Label
                  htmlFor="seller-image-upload"
                  className="cursor-pointer flex flex-col items-center justify-center py-6 space-y-2"
                >
                  <UploadCloud className="w-10 h-10 text-indigo-500" />
                  <span className="text-xs font-bold text-slate-700">
                    Click to upload or drag image here
                  </span>
                  <span className="text-[10px] text-slate-400">
                    PNG, JPG, WEBP up to 10MB
                  </span>
                </Label>
              )}
            </div>
          </div>

          {/* Product Title */}
          <div>
            <Label htmlFor="title" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
              Product Title *
            </Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Premium Leather Biker Jacket"
              required
              className="rounded-xl border-slate-200 text-sm"
            />
          </div>

          {/* Category & Brand Selectors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                Category *
              </Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
                <option value="accessories">Accessories</option>
                <option value="footwear">Footwear</option>
              </select>
            </div>

            <div>
              <Label htmlFor="brand" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                Brand *
              </Label>
              <select
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="nike">Nike</option>
                <option value="adidas">Adidas</option>
                <option value="puma">Puma</option>
                <option value="levi">Levi's</option>
                <option value="zara">Zara</option>
                <option value="h&m">H&M</option>
              </select>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label htmlFor="price" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                Price ($) *
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="199.99"
                required
                className="rounded-xl border-slate-200 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="salePrice" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                Sale Price ($)
              </Label>
              <Input
                id="salePrice"
                name="salePrice"
                type="number"
                step="0.01"
                value={formData.salePrice}
                onChange={handleInputChange}
                placeholder="149.99"
                className="rounded-xl border-slate-200 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="totalStock" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                Stock Qty *
              </Label>
              <Input
                id="totalStock"
                name="totalStock"
                type="number"
                value={formData.totalStock}
                onChange={handleInputChange}
                placeholder="10"
                required
                className="rounded-xl border-slate-200 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your item details, condition, fit, and highlights..."
              rows={3}
              className="rounded-xl border-slate-200 text-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-6 rounded-2xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 text-sm mt-4"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            {isSubmitting ? "Publishing Product..." : "List Product Live for Sale"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default SellProductDialog;
