import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";
import { useState, useEffect } from "react";

function ShoppingLayout() {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
      return [];
    }
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className={`flex flex-col overflow-hidden min-h-screen transition-colors duration-300 ${isDarkMode ? "bg-[#0A0C14] text-white dark" : "bg-slate-50 text-slate-900"}`}>
      <ShoppingHeader
        wishlist={wishlist}
        setWishlist={setWishlist}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
      <main className="flex flex-col w-full flex-1">
        <Outlet context={{ wishlist, setWishlist, isDarkMode, setIsDarkMode }} />
      </main>
    </div>
  );
}

export default ShoppingLayout;
