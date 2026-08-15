import ProductFilter from "@/components/shopping-view/filter";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { sortOptions, categoryOptionsMap, brandOptionsMap } from "@/config";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import { ArrowUpDownIcon, X, SlidersHorizontal, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useOutletContext } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import ShoppingFooter from "@/components/shopping-view/footer";

function createSearchParamsHelper(filterParams) {
  const queryParams = [];

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",");
      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }

  return queryParams.join("&");
}

function ShoppingListing() {
  const { wishlist, setWishlist, isDarkMode } = useOutletContext() || {};
  const dispatch = useDispatch();
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { toast } = useToast();

  const categorySearchParam = searchParams.get("category");

  function handleSort(value) {
    setSort(value);
  }

  function handleFilter(getSectionId, getCurrentOption) {
    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      cpyFilters = {
        ...cpyFilters,
        [getSectionId]: [getCurrentOption],
      };
    } else {
      const indexOfCurrentOption =
        cpyFilters[getSectionId].indexOf(getCurrentOption);

      if (indexOfCurrentOption === -1)
        cpyFilters[getSectionId].push(getCurrentOption);
      else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);

      if (cpyFilters[getSectionId].length === 0) {
        delete cpyFilters[getSectionId];
      }
    }

    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
    const createQueryString = createSearchParamsHelper(cpyFilters);
    setSearchParams(new URLSearchParams(createQueryString));
  }

  function handleClearAllFilters() {
    setFilters({});
    sessionStorage.removeItem("filters");
    setSearchParams(new URLSearchParams(""));
  }

  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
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

  useEffect(() => {
    setSort("price-lowtohigh");

    const paramsFromUrl = {};
    for (const [key, value] of searchParams.entries()) {
      if (key !== "sortBy" && value) {
        paramsFromUrl[key] = value.split(",");
      }
    }

    if (Object.keys(paramsFromUrl).length > 0) {
      setFilters(paramsFromUrl);
      sessionStorage.setItem("filters", JSON.stringify(paramsFromUrl));
    } else {
      const storedFilters = JSON.parse(sessionStorage.getItem("filters")) || {};
      setFilters(storedFilters);
    }
  }, [searchParams.toString()]);

  useEffect(() => {
    if (sort !== null) {
      dispatch(
        fetchAllFilteredProducts({ filterParams: filters, sortParams: sort })
      );
    }
  }, [dispatch, sort, filters]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  const activeFilterEntries = Object.entries(filters).flatMap(([section, values]) =>
    values.map((val) => ({ section, val }))
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0A0C14] text-white" : "bg-slate-50 text-slate-900"
    }`}>
      <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 p-4 md:p-8">
        <ProductFilter filters={filters} handleFilter={handleFilter} isDarkMode={isDarkMode} />
        
        <div className={`w-full rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
        }`}>
          <div>
            {/* Header Toolbar */}
            <div className={`p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDarkMode ? "border-slate-800" : "border-slate-200/80"
            }`}>
              <div>
                <h1 className={`text-2xl font-black tracking-tight flex items-center gap-2 ${
                  isDarkMode ? "text-white" : "text-slate-900"
                }`}>
                  Explore Catalog
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                </h1>
                <p className={`text-xs mt-1 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  Showing <strong className={isDarkMode ? "text-white" : "text-slate-800"}>{productList?.length || 0}</strong> premium items
                </p>
              </div>

              <div className="flex items-center gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-xl border-slate-300 hover:border-indigo-600 font-semibold flex items-center gap-2 px-4 py-5"
                    >
                      <ArrowUpDownIcon className="h-4 w-4 text-indigo-600" />
                      <span>Sort by Price & Popularity</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[220px] rounded-xl shadow-xl p-2 border-slate-200">
                    <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                      {sortOptions.map((sortItem) => (
                        <DropdownMenuRadioItem
                          value={sortItem.id}
                          key={sortItem.id}
                          className="rounded-lg font-medium cursor-pointer"
                        >
                          {sortItem.label}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterEntries.length > 0 && (
              <div className="px-6 py-3 bg-slate-50/80 border-b border-slate-200/60 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1 flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters:
                </span>
                {activeFilterEntries.map(({ section, val }) => (
                  <Badge
                    key={`${section}-${val}`}
                    className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-indigo-200 font-medium text-xs px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer transition-colors"
                    onClick={() => handleFilter(section, val)}
                  >
                    {section === "category"
                      ? categoryOptionsMap[val] || val
                      : brandOptionsMap[val] || val}
                    <X className="w-3 h-3 ml-0.5" />
                  </Badge>
                ))}
                <Button
                  onClick={handleClearAllFilters}
                  variant="ghost"
                  size="sm"
                  className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 font-bold ml-auto px-3 h-7 rounded-lg"
                >
                  Clear All
                </Button>
              </div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
              {productList && productList.length > 0
                ? productList.map((productItem) => (
                    <ShoppingProductTile
                      key={productItem._id}
                      handleGetProductDetails={handleGetProductDetails}
                      product={productItem}
                      handleAddtoCart={handleAddtoCart}
                      wishlist={wishlist}
                      setWishlist={setWishlist}
                    />
                  ))
                : (
                  <div className="col-span-full text-center py-20 space-y-4">
                    <p className="text-slate-400 font-semibold text-lg">
                      No products match your selected filters.
                    </p>
                    <Button onClick={handleClearAllFilters} className="bg-indigo-600 text-white rounded-xl">
                      Clear Filters & Show All Products
                    </Button>
                  </div>
                )}
            </div>
          </div>
        </div>

        <ProductDetailsDialog
          open={openDetailsDialog}
          setOpen={setOpenDetailsDialog}
          productDetails={productDetails}
        />
      </div>

      <ShoppingFooter />
    </div>
  );
}

export default ShoppingListing;
