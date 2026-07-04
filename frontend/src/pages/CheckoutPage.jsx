import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cart, totalAmount, dispatch } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      toast.success('Order placed successfully! Thank you for shopping.');
      dispatch({ type: 'CLEAR_CART' });
      navigate('/');
    }, 500);
  };

  if (cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold mb-2">Shipping Information</h2>
          <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="w-full border p-2 rounded" />
          <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} required className="w-full border p-2 rounded" />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required className="w-full border p-2 rounded" />
          <div className="grid grid-cols-2 gap-4">
            <input name="city" placeholder="City" value={form.city} onChange={handleChange} required className="border p-2 rounded" />
            <input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} required className="border p-2 rounded" />
          </div>
          <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
            Place Order
          </button>
        </form>

        <div className="bg-gray-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          {cart.items.map((item) => (
            <div key={`${item.id}-${item.size}`} className="flex justify-between py-2 border-b">
              <span>{item.name} (x{item.quantity})</span>
              <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg mt-4">
            <span>Total</span>
            <span>Rs. {totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
