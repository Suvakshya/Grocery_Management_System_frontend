// import { useState } from "react";
// import ProductCard from "./ProductCard";
// import { useAppContext } from "../context/appContext";
// const BestSeller = () => {
//   const { products } = useAppContext();
//   return (
//     <div className="mt-16">
//       <p className="text-2xl md:text-3xl font-medium">Best Sellers</p>
//       <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 items-center justify-center">
//         {products
//           .filter((product) => product.inStock)
//           .slice(0, 5)
//           .map((product, index) => (
//             <ProductCard key={index} product={product} />
//           ))}
//       </div>
//     </div>
//   );
// };
// export default BestSeller;



import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "../context/appContext";

const BestSeller = () => {
  const { products, axios } = useAppContext();
  const [recommendations, setRecommendations] = useState({
    popular: [],
    trending: [],
    bestSelling: []
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('popular');
  const [updateMessage, setUpdateMessage] = useState('');

  // Fetch recommendations from backend
  const fetchRecommendations = async (showMessage = false) => {
    try {
      setLoading(true);
      
      const response = await axios.get(
        "/api/recommendations/multi?types=popular,best-selling,trending&limit=5"
      );

      if (response.data.success) {
        const recData = {};
        response.data.data.forEach(item => {
          if (item.type === 'popular') recData.popular = item.data;
          if (item.type === 'best-selling') recData.bestSelling = item.data;
          if (item.type === 'trending') recData.trending = item.data;
        });
        
        setRecommendations(recData);
        
        if (showMessage) {
          setUpdateMessage('✅ Recommendations updated!');
          setTimeout(() => setUpdateMessage(''), 3000);
        }
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchRecommendations();
  }, []);

  // Listen for custom events from real actions
  useEffect(() => {
    const handleProductAdded = () => {
      console.log("New product added via admin - refreshing recommendations");
      fetchRecommendations(true);
      setActiveTab('popular');
    };

    const handleOrderPlaced = () => {
      console.log("New order placed via user - refreshing recommendations");
      fetchRecommendations(true);
      setActiveTab('bestSelling');
    };

    window.addEventListener('product-added', handleProductAdded);
    window.addEventListener('order-placed', handleOrderPlaced);

    return () => {
      window.removeEventListener('product-added', handleProductAdded);
      window.removeEventListener('order-placed', handleOrderPlaced);
    };
  }, []);

  // Manual refresh button (optional - can keep or remove)
  const handleRefresh = () => {
    fetchRecommendations(true);
  };

  // Get current products based on active tab
  const getCurrentProducts = () => {
    if (recommendations[activeTab]?.length > 0) {
      return recommendations[activeTab];
    }
    return products.filter((product) => product.inStock).slice(0, 5);
  };

  const currentProducts = getCurrentProducts();

  const tabs = [
    { id: 'popular', label: 'Popular', icon: '🔥' },
    { id: 'bestSelling', label: 'Best Sellers', icon: '🏆' },
    { id: 'trending', label: 'Trending', icon: '📈' }
  ];

  return (
    <div className="mt-16">
      {/* Header with tabs and refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center gap-3">
          <p className="text-2xl md:text-3xl font-medium mb-4 sm:mb-0">
            {activeTab === 'popular' && 'Popular Products'}
            {activeTab === 'bestSelling' && 'Best Sellers'}
            {activeTab === 'trending' && 'Trending Now'}
          </p>
          
          {/* Optional refresh button - you can remove this if you want */}
          <button 
            onClick={handleRefresh}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Refresh recommendations"
          >
            <svg 
              className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
              />
            </svg>
          </button>
        </div>
        
        {/* Tab buttons */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg w-fit">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Update message */}
      {updateMessage && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center animate-pulse">
          {updateMessage}
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-200 animate-pulse h-64 rounded-lg"></div>
          ))}
        </div>
      ) : (
        /* Products grid */
        <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 items-center justify-center">
          {currentProducts.map((product, index) => (
            <ProductCard key={product._id || index} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BestSeller;