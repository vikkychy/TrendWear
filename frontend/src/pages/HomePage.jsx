import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';  // 👈 new import
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { products } = useProducts();  // 👈 replaces import from data
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero – identical to before */}
      <section className="bg-indigo-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">New Season Arrivals</h1>
        <p className="text-lg md:text-xl mb-8">Refresh your wardrobe with the latest styles</p>
        <Link
          to="/products"
          className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;