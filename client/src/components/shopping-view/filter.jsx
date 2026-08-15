import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { SlidersHorizontal } from "lucide-react";

const colorSwatches = [
  { id: "black", bg: "bg-slate-900", border: "border-slate-900" },
  { id: "white", bg: "bg-white", border: "border-slate-300" },
  { id: "beige", bg: "bg-amber-100", border: "border-amber-200" },
  { id: "blue", bg: "bg-indigo-600", border: "border-indigo-600" },
  { id: "green", bg: "bg-emerald-600", border: "border-emerald-600" },
  { id: "yellow", bg: "bg-amber-400", border: "border-amber-400" },
];

const sizePills = ["XS", "S", "M", "L", "XL", "XXL"];

function ProductFilter({ filters, handleFilter, isDarkMode }) {
  return (
    <div className={`rounded-2xl border shadow-sm overflow-hidden sticky top-24 transition-colors duration-300 ${
      isDarkMode 
        ? "bg-slate-900 border-slate-800 text-white" 
        : "bg-white border-slate-200/80 text-slate-900"
    }`}>
      <div className={`p-4 border-b flex items-center justify-between ${
        isDarkMode ? "bg-slate-950/60 border-slate-800" : "bg-slate-50/50 border-slate-100"
      }`}>
        <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal className={`w-4 h-4 ${isDarkMode ? "text-pink-400" : "text-indigo-600"}`} /> Filters
        </h2>
      </div>

      <div className="p-5 space-y-6">
        {Object.keys(filterOptions).map((keyItem) => (
          <Fragment key={keyItem}>
            <div>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${
                isDarkMode ? "text-slate-400" : "text-slate-400"
              }`}>
                {keyItem}
              </h3>
              <div className="grid gap-2.5">
                {filterOptions[keyItem].map((option) => {
                  const isChecked =
                    filters &&
                    Object.keys(filters).length > 0 &&
                    filters[keyItem] &&
                    filters[keyItem].indexOf(option.id) > -1;

                  return (
                    <Label
                      key={option.id}
                      className={`flex text-xs font-semibold items-center gap-2.5 cursor-pointer transition-colors ${
                        isDarkMode ? "text-slate-200 hover:text-pink-400" : "text-slate-700 hover:text-indigo-600"
                      }`}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => handleFilter(keyItem, option.id)}
                        className={`rounded-md ${
                          isDarkMode 
                            ? "border-slate-700 data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600" 
                            : "border-slate-300 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                        }`}
                      />
                      <span>{option.label}</span>
                    </Label>
                  );
                })}
              </div>
            </div>
            <Separator className={isDarkMode ? "bg-slate-800" : "bg-slate-100"} />
          </Fragment>
        ))}

        {/* Extra Visual Swatches */}
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
            Color Swatches
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {colorSwatches.map((c) => (
              <span
                key={c.id}
                className={`w-6 h-6 rounded-full border-2 ${c.bg} ${c.border} cursor-pointer hover:scale-110 transition-transform shadow-sm`}
                title={c.id}
              />
            ))}
          </div>
        </div>

        <Separator className={isDarkMode ? "bg-slate-800" : "bg-slate-100"} />

        <div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
            Sizes
          </h3>
          <div className="flex items-center gap-1.5 flex-wrap">
            {sizePills.map((s) => (
              <span
                key={s}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-md border cursor-pointer hover:border-indigo-600 transition-colors ${
                  isDarkMode 
                    ? "bg-slate-800 border-slate-700 text-slate-300 hover:text-white" 
                    : "bg-slate-100 border-slate-200 text-slate-700"
                }`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductFilter;
