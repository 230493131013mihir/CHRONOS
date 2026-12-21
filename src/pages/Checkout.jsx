
import { useState } from "react";
import { useShop } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, cartTotal } = useShop();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0c0c0c] text-[#f5f0e8] flex items-center justify-center text-center px-6">
        <div>
          <h1 className="text-4xl text-[#c5a46d] font-serif">
            Thank You!
          </h1>
          <p className="mt-4 text-gray-300">
            Your order details have been submitted.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-8 bg-[#c5a46d] text-black px-8 py-3"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#f5f0e8] px-6 py-12">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-serif text-[#c5a46d] mb-10">
          Secure Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-12">

          <form onSubmit={handleSubmit} className="space-y-5">

            {[
              ["name", "Full Name", "text"],
              ["email", "Email Address", "email"],
              ["phone", "Phone Number", "tel"],
              ["address", "Delivery Address", "text"],
              ["city", "City", "text"],
              ["pincode", "PIN Code", "text"],
            ].map(([name, label, type]) => (
              <div key={name}>
                <label className="block mb-2 text-sm text-gray-300">
                  {label}
                </label>

                <input
                  required
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full bg-[#171717] border border-gray-700 p-3 outline-none focus:border-[#c5a46d]"
                />
              </div>
            ))}

            <div>
              <label className="block mb-2 text-sm">
                Payment Method
              </label>

              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full bg-[#171717] border border-gray-700 p-3"
              >
                <option value="COD">Cash on Delivery</option>
                <option value="UPI">UPI</option>
                <option value="Card">Credit / Debit Card</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full bg-[#c5a46d] text-black py-4 font-semibold disabled:opacity-40"
            >
              Place Order
            </button>

          </form>

          <div className="bg-[#171717] p-6 h-fit">
            <h2 className="text-2xl font-serif mb-6">
              Order Summary
            </h2>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b border-gray-700 py-4 gap-4"
              >
                <span>{item.name} × {item.quantity}</span>
                <span>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}

            <div className="flex justify-between mt-6 text-xl text-[#c5a46d]">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString("en-IN")}</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
