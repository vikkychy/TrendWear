import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  const updateQuantity = (newQty) => {
    if (newQty < 1) {
      dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id, size: item.size } });
      toast.error('Item removed from cart');
    } else {
      dispatch({
        type: 'UPDATE_QUANTITY',
        payload: { id: item.id, size: item.size, quantity: newQty },
      });
    }
  };

  return (
    <div className="flex items-center gap-4 border-b py-4">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-500">
          Size: {item.size} {item.color && `| Color: ${item.color}`}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <button onClick={() => updateQuantity(item.quantity - 1)} className="px-2 py-1 border rounded">-</button>
          <span className="w-8 text-center">{item.quantity}</span>
          <button onClick={() => updateQuantity(item.quantity + 1)} className="px-2 py-1 border rounded">+</button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold">NRs. {(item.price * item.quantity).toLocaleString()}</p>
        <button
          onClick={() => {
            dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id, size: item.size } });
            toast.error('Item removed');
          }}
          className="text-red-500 text-sm hover:underline mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
