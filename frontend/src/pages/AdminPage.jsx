import { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const AdminPage = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [form, setForm] = useState({
    name: '',
    category: 'tops',
    price: '',
    sizes: '',
    colors: '',
    image: '',
    description: '',
    stock: '',
  });

  const handleLogin = () => {
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Wrong password');
    }
  };

  const resetForm = () => {
    setForm({ name: '', category: 'tops', price: '', sizes: '', colors: '', image: '', description: '', stock: '' });
    setEditingProduct(null);
  };

  const startEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      sizes: product.sizes.join(', '),
      colors: product.colors.join(', '),
      image: product.images[0],
      description: product.description,
      stock: product.stock,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      sizes: form.sizes.split(',').map(s => s.trim()),
      colors: form.colors.split(',').map(c => c.trim()),
      images: [form.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
      description: form.description,
      stock: parseInt(form.stock) || 0,
    };
    if (editingProduct) {
      updateProduct(editingProduct.id, newProduct);
    } else {
      addProduct(newProduct);
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) deleteProduct(id);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded mb-4"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="bg-white p-6 rounded-xl shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="border p-2 rounded" />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="border p-2 rounded">
            <option value="tops">Tops</option>
            <option value="bottoms">Bottoms</option>
            <option value="dresses">Dresses</option>
            <option value="outerwear">Outerwear</option>
            <option value="accessories">Accessories</option>
          </select>
          <input type="number" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="border p-2 rounded" />
          <input placeholder="Sizes (comma separated)" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} className="border p-2 rounded" />
          <input placeholder="Colors (comma separated)" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} className="border p-2 rounded" />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="border p-2 rounded" />
          <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="border p-2 rounded" />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="border p-2 rounded md:col-span-2" rows="2" />
          <div className="md:col-span-2 flex gap-4">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
              {editingProduct ? 'Update Product' : 'Add Product'}
            </button>
            {editingProduct && (
              <button type="button" onClick={resetForm} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">All Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Image</th>
                <th className="py-2">Name</th>
                <th className="py-2">Category</th>
                <th className="py-2">Price</th>
                <th className="py-2">Stock</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">
                    <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded" />
                  </td>
                  <td className="py-2">{product.name}</td>
                  <td className="py-2 capitalize">{product.category}</td>
                  <td className="py-2">${product.price.toFixed(2)}</td>
                  <td className="py-2">{product.stock}</td>
                  <td className="py-2 flex gap-2">
                    <button onClick={() => startEdit(product)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
