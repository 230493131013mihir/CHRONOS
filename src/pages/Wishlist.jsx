
import { useShop } from "../context/ShopContext";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#f5f0e8] px-6 py-12">

      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <p className="text-[#c5a46d] tracking-[0.3em] text-sm">
            YOUR PERSONAL COLLECTION
          </p>

          <h1 className="text-4xl md:text-5xl font-serif mt-4">
            My Wishlist
          </h1>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={48} className="mx-auto text-[#c5a46d] mb-6" />

            <h2 className="text-2xl mb-3">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-400">
              Save the timepieces you love.
            </p>
          </div>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlist.map((product) => (

              <div
                key={product.id}
                className="border border-[#393126] p-5"
              >

                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover mb-5"
                  />
                )}

                <h2 className="text-xl font-serif">
                  {product.name}
                </h2>

                <p className="text-[#c5a46d] mt-2">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-[#c5a46d] text-black py-3 flex justify-center items-center gap-2"
                  >
                    <ShoppingBag size={17} />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="border border-gray-600 p-3"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Wishlist;
