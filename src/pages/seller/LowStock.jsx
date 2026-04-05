import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const LowStock = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [threshold, setThreshold] = useState(10);
  const [filter, setFilter] = useState('all'); // all, critical, warning
  const [editingStock, setEditingStock] = useState(null);
  const [newStockValue, setNewStockValue] = useState('');
  const { axios } = useContext(AppContext);

  useEffect(() => {
    fetchLowStockProducts();
    fetchStockStats();
  }, [threshold]);

  const fetchLowStockProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/stock/low-stock?threshold=${threshold}`);
      if (data.success) {
        setProducts(data.data.products);
      }
    } catch (error) {
      console.error("Error fetching low stock products:", error);
      toast.error("Failed to load low stock products");
    } finally {
      setLoading(false);
    }
  };

  const fetchStockStats = async () => {
    try {
      const { data } = await axios.get("/api/stock/statistics");
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error("Error fetching stock stats:", error);
    }
  };

  const handleUpdateStock = async (productId) => {
    if (!newStockValue || parseInt(newStockValue) < 0) {
      toast.error("Please enter a valid stock quantity");
      return;
    }

    try {
      const { data } = await axios.post("/api/product/stock-quantity", {
        id: productId,
        stockQuantity: parseInt(newStockValue)
      });

      if (data.success) {
        toast.success("Stock updated successfully");
        setEditingStock(null);
        fetchLowStockProducts();
        fetchStockStats();
      }
    } catch (error) {
      console.error("Error updating stock:", error);
      toast.error(error.response?.data?.message || "Failed to update stock");
    }
  };

  const handleRestockAll = async () => {
    if (!window.confirm("This will set all low stock products to 50 units. Continue?")) return;

    try {
      const updates = products.map(p => ({
        productId: p._id,
        stockQuantity: 50
      }));

      const { data } = await axios.post("/api/stock/bulk-update", { updates });
      
      if (data.success) {
        toast.success("All products restocked successfully");
        fetchLowStockProducts();
        fetchStockStats();
      }
    } catch (error) {
      console.error("Error restocking products:", error);
      toast.error("Failed to restock products");
    }
  };

  const getStockLevelClass = (quantity) => {
    if (quantity <= 5) return "bg-red-100 text-red-700 border-red-200";
    if (quantity <= 10) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    return "bg-green-100 text-green-700 border-green-200";
  };

  const getStockLevelText = (quantity) => {
    if (quantity <= 5) return "Critical";
    if (quantity <= 10) return "Low";
    return "Normal";
  };

  const filteredProducts = products.filter(p => {
    if (filter === 'critical') return p.stockQuantity <= 5;
    if (filter === 'warning') return p.stockQuantity > 5 && p.stockQuantity <= 10;
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Low Stock Management</h1>
          <p className="text-gray-500 mt-1">Monitor and manage products running low</p>
        </div>
        
        <div className="flex gap-3 mt-4 md:mt-0">
          <select
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="5">Threshold: 5 units</option>
            <option value="10">Threshold: 10 units</option>
            <option value="20">Threshold: 20 units</option>
            <option value="50">Threshold: 50 units</option>
          </select>
          
          <button
            onClick={handleRestockAll}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Restock All
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="text-2xl font-bold">{stats.totalProducts}</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">In Stock</p>
            <p className="text-2xl font-bold text-green-600">{stats.inStock}</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Low Stock</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.lowStockCount}</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Critical</p>
            <p className="text-2xl font-bold text-red-600">{stats.criticalStockCount}</p>
          </div>
        </div>
      )}

      {/* Stock Health Chart */}
      {stats && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
          <h3 className="font-semibold mb-4">Stock Health Overview</h3>
          <div className="flex h-8 rounded-lg overflow-hidden">
            <div 
              className="bg-green-500 h-full flex items-center justify-center text-xs text-white font-medium"
              style={{ width: `${(stats.stockHealth.healthy / stats.totalProducts) * 100}%` }}
            >
              {stats.stockHealth.healthy > 0 && `${Math.round((stats.stockHealth.healthy / stats.totalProducts) * 100)}% Healthy`}
            </div>
            <div 
              className="bg-yellow-500 h-full flex items-center justify-center text-xs text-white font-medium"
              style={{ width: `${(stats.stockHealth.lowStock / stats.totalProducts) * 100}%` }}
            >
              {stats.stockHealth.lowStock > 0 && `${Math.round((stats.stockHealth.lowStock / stats.totalProducts) * 100)}% Low`}
            </div>
            <div 
              className="bg-red-500 h-full flex items-center justify-center text-xs text-white font-medium"
              style={{ width: `${(stats.stockHealth.critical / stats.totalProducts) * 100}%` }}
            >
              {stats.stockHealth.critical > 0 && `${Math.round((stats.stockHealth.critical / stats.totalProducts) * 100)}% Critical`}
            </div>
            <div 
              className="bg-gray-500 h-full flex items-center justify-center text-xs text-white font-medium"
              style={{ width: `${(stats.stockHealth.outOfStock / stats.totalProducts) * 100}%` }}
            >
              {stats.stockHealth.outOfStock > 0 && `${Math.round((stats.stockHealth.outOfStock / stats.totalProducts) * 100)}% Out`}
            </div>
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded"></span> Healthy</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-500 rounded"></span> Low Stock</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded"></span> Critical</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-500 rounded"></span> Out of Stock</span>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'all' ? 'bg-indigo-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Low Stock ({products.length})
        </button>
        <button
          onClick={() => setFilter('warning')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'warning' ? 'bg-yellow-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Warning (6-10)
        </button>
        <button
          onClick={() => setFilter('critical')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            filter === 'critical' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Critical (≤5)
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={product.image?.[0] ? `http://localhost:5000/images/${product.image[0]}` : 'https://via.placeholder.com/50'} 
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded"
                        onError={(e) => e.target.src = 'https://via.placeholder.com/50'}
                      />
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{product.category}</td>
                  <td className="px-6 py-4 text-sm">${product.offerPrice}</td>
                  <td className="px-6 py-4">
                    {editingStock === product._id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={newStockValue}
                          onChange={(e) => setNewStockValue(e.target.value)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                          min="0"
                          autoFocus
                        />
                        <button
                          onClick={() => handleUpdateStock(product._id)}
                          className="text-green-600 hover:text-green-800"
                        >
                          ✓
                        </button>
                        <button
                          onClick={() => {
                            setEditingStock(null);
                            setNewStockValue('');
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          ✗
                        </button>
                      </div>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStockLevelClass(product.stockQuantity)}`}>
                        {product.stockQuantity} units
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStockLevelClass(product.stockQuantity)}`}>
                      {getStockLevelText(product.stockQuantity)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingStock(product._id);
                          setNewStockValue(product.stockQuantity.toString());
                        }}
                        className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                      >
                        Update
                      </button>
                      <Link
                        to={`/seller/product-list?edit=${product._id}`}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-500">No low stock products found</p>
            <p className="text-sm text-gray-400 mt-1">All products are at healthy stock levels</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
          <h4 className="font-medium text-indigo-800 mb-2">Quick Tips</h4>
          <ul className="text-sm text-indigo-600 space-y-1">
            <li>• Products with ≤5 units need immediate attention</li>
            <li>• Consider setting up automatic reorder for critical items</li>
            <li>• Update stock regularly to maintain accuracy</li>
          </ul>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
          <h4 className="font-medium text-green-800 mb-2">Average Stock Level</h4>
          <p className="text-2xl font-bold text-green-600">{stats?.avgStock || 0} units</p>
          <p className="text-sm text-green-600 mt-1">Across all products</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
          <h4 className="font-medium text-purple-800 mb-2">Recommendation</h4>
          <p className="text-sm text-purple-600">
            {stats?.criticalStockCount > 0 
              ? `Order ${stats.criticalStockCount} critical products immediately` 
              : stats?.lowStockCount > 0
              ? `Plan to restock ${stats.lowStockCount} products soon`
              : "Stock levels are healthy"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LowStock;