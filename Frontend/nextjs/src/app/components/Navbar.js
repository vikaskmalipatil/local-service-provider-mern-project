"use client";
import { useRouter } from "next/navigation";
import { Search, MapPin, ShoppingCart, User } from "lucide-react";


const Navbar = () => {
  const router = useRouter();
  return (
    <header className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">

        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-lg">
          <div className="bg-black text-white px-2 py-1 rounded">UC</div>
          <span>LocalFinder</span>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-6 text-gray-600 text-sm">
          <span className="hover:text-black cursor-pointer">Revamp</span>
          <span className="hover:text-black cursor-pointer">Native</span>
          <span className="hover:text-black cursor-pointer">Beauty</span>
        </nav>

        {/* Location */}
        <button onClick={() => router.push("/choose-location")}><div className="hidden lg:flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-600">
          <MapPin size={16} />
          <span>Choose location</span>
        </div></button>

        {/* Search */}
        <div className="flex-1 flex items-center border rounded-lg px-3 py-2">
          <Search size={16} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search for services..."
            className="ml-2 w-full outline-none text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <ShoppingCart className="cursor-pointer" />
          <button onClick={() => router.push("/profile")}><User className="cursor-pointer" /></button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;