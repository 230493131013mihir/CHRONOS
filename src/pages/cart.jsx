
import { useShop } from "../context/ShopContext";

function Cart() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useShop();

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#f5f0e8] px-6 py-12">
      <h1 className="text-4xl text-[#c5a46d] mb-8">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is currently empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap justify-between items-center gap-4 border-b border-gray-700 py-6"
            >
              <div>
                <h2 className="text-xl">{item.name}</h2>
                <p className="text-[#c5a46d]">₹{item.price.toLocaleString("en-IN")}</p>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2 className="text-2xl mt-8">
            Total: ₹{cartTotal.toLocaleString("en-IN")}
          </h2>
        </>
      )}
    </div>
  );
}

export default Cart;
