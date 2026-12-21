
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ShoppingBag, Heart } from "lucide-react";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Journal from "./pages/Journal";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-5xl font-serif tracking-widest">
          CHRONOS
        </h1>
        <p className="mt-4 text-[#c5a46d] tracking-widest">
          TIME, PRESERVED.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#0c0c0c] text-[#f5f0e8] min-h-screen">

        <nav className="flex justify-between items-center px-6 py-5 border-b border-gray-800">

          <Link to="/" className="text-2xl tracking-widest font-serif">
            CHRONOS
          </Link>

          <div className="flex gap-6">
            <Link to="/wishlist" className="flex gap-2 items-center">
              <Heart size={19} /> Wishlist
            </Link>

            <Link to="/cart" className="flex gap-2 items-center">
              <ShoppingBag size={19} /> Cart
            </Link>
            <Link to="/journal">Journal</Link>
          </div>

        </nav>

        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/journal" element={<Journal />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
