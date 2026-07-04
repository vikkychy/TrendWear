import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();

  const quickAdd = () => {
    if (product.sizes.length > 0) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size: product.sizes[0],
          color: product.colors[0],
        },
      });
      toast.success(`${product.name} added to cart`);
    }
  };

  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{product.name}</h3>
        <p className="text-gray-600 mt-1">NRs. {product.price.toLocaleString()}</p>
        <button
          onClick={quickAdd}
          className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Quick Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
