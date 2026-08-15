import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";
import { CheckCircle2, Edit2, Trash2, MapPin } from "lucide-react";

function AddressCard({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId,
}) {
  const isSelected = selectedId?._id === addressInfo?._id;

  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`cursor-pointer rounded-2xl transition-all duration-200 relative overflow-hidden ${
        isSelected
          ? "border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 dark:border-indigo-500 shadow-md ring-2 ring-indigo-600/20"
          : "border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-slate-700"
      }`}
    >
      {isSelected && (
        <div className="bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl absolute top-0 right-0 flex items-center gap-1 shadow-sm">
          <CheckCircle2 className="w-3 h-3" /> SELECTED
        </div>
      )}

      <CardContent className="p-4 space-y-1.5 text-xs">
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-extrabold text-sm mb-1">
          <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="line-clamp-1">{addressInfo?.address}</span>
        </div>

        <div className="text-slate-600 dark:text-slate-300 font-medium">
          {addressInfo?.city}, PIN: <strong className="text-slate-800 dark:text-slate-100">{addressInfo?.pincode}</strong>
        </div>

        <div className="text-slate-600 dark:text-slate-300 font-medium">
          Phone: <strong className="text-slate-800 dark:text-slate-100">{addressInfo?.phone}</strong>
        </div>

        {addressInfo?.notes && (
          <div className="text-[11px] italic text-slate-500 dark:text-slate-400 bg-white/60 dark:bg-slate-950/40 p-2 rounded-lg border border-slate-100 dark:border-slate-800 mt-2">
            "{addressInfo?.notes}"
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 py-2 bg-white/40 dark:bg-slate-950/30 border-t border-slate-100 dark:border-slate-800 flex justify-between">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            handleEditAddress(addressInfo);
          }}
          className="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 flex items-center gap-1 h-7 px-2"
        >
          <Edit2 className="w-3 h-3" /> Edit
        </Button>
        
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            handleDeleteAddress(addressInfo);
          }}
          className="text-[11px] font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-1 h-7 px-2"
        >
          <Trash2 className="w-3 h-3" /> Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AddressCard;
