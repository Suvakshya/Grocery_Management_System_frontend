// // import toast from "react-hot-toast";
// // import { useAppContext } from "../../context/AppContext";

// // const ProductList = () => {
// //   const { products, fetchProducts, axios } = useAppContext();

// //   const toggleStock = async (id, inStock) => {
// //     try {
// //       const { data } = await axios.post("/api/product/stock", { id, inStock });
// //       if (data.success) {
// //         fetchProducts();
// //         toast.success(data.message);
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       toast.success(error.message);
// //     }
// //   };
// //   return (
// //     <div className="flex-1 py-10 flex flex-col justify-between">
// //       <div className="w-full md:p-10 p-4">
// //         <h2 className="pb-4 text-lg font-medium">All Products</h2>
// //         <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
// //           <table className="md:table-auto table-fixed w-full overflow-hidden">
// //             <thead className="text-gray-900 text-sm text-left">
// //               <tr>
// //                 <th className="px-4 py-3 font-semibold truncate">Product</th>
// //                 <th className="px-4 py-3 font-semibold truncate">Category</th>
// //                 <th className="px-4 py-3 font-semibold truncate hidden md:block">
// //                   Selling Price
// //                 </th>
// //                 <th className="px-4 py-3 font-semibold truncate">In Stock</th>
// //               </tr>
// //             </thead>
// //             <tbody className="text-sm text-gray-500">
// //               {products.map((product) => (
// //                 <tr key={product._id} className="border-t border-gray-500/20">
// //                   <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
// //                     <div className="border border-gray-300 rounded p-2">
// //                       <img
// //                         src={`http://localhost:5000/images/${product.image[0]}`}
// //                         alt="Product"
// //                         className="w-16"
// //                       />
// //                     </div>
// //                     <span className="truncate max-sm:hidden w-full">
// //                       {product.name}
// //                     </span>
// //                   </td>
// //                   <td className="px-4 py-3">{product.category}</td>
// //                   <td className="px-4 py-3 max-sm:hidden">
// //                     ${product.offerPrice}
// //                   </td>
// //                   <td className="px-4 py-3">
// //                     <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
// //                       <input
// //                         onClick={() =>
// //                           toggleStock(product._id, !product.inStock)
// //                         }
// //                         checked={product.inStock}
// //                         type="checkbox"
// //                         className="sr-only peer"
// //                         defaultChecked={product.inStock}
// //                       />
// //                       <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
// //                       <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
// //                     </label>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };
// // export default ProductList;

// import toast from "react-hot-toast";
// import { useAppContext } from "../../context/AppContext";
// import { useState } from "react";

// const ProductList = () => {
//   const { products, fetchProducts, axios } = useAppContext();
//   const [editingStock, setEditingStock] = useState(null);
//   const [stockValue, setStockValue] = useState("");

//   const toggleStock = async (id, inStock) => {
//     try {
//       const { data } = await axios.post("/api/product/stock", { id, inStock });
//       if (data.success) {
//         fetchProducts();
//         toast.success(data.message);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const updateStockQuantity = async (id) => {
//     try {
//       const { data } = await axios.post("/api/product/stock-quantity", {
//         id,
//         stockQuantity: parseInt(stockValue) || 0,
//       });
      
//       if (data.success) {
//         fetchProducts();
//         setEditingStock(null);
//         setStockValue("");
//         toast.success("Stock quantity updated successfully");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const getStockStatusClass = (quantity, inStock) => {
//     if (!inStock) return "bg-red-100 text-red-800";
//     if (quantity === 0) return "bg-red-100 text-red-800";
//     if (quantity <= 10) return "bg-yellow-100 text-yellow-800";
//     return "bg-green-100 text-green-800";
//   };

//   return (
//     <div className="flex-1 py-10 flex flex-col justify-between">
//       <div className="w-full md:p-10 p-4">
//         <h2 className="pb-4 text-lg font-medium">All Products</h2>
//         <div className="flex flex-col items-center max-w-5xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
//           <table className="md:table-auto table-fixed w-full overflow-hidden">
//             <thead className="text-gray-900 text-sm text-left">
//               <tr>
//                 <th className="px-4 py-3 font-semibold truncate">Product</th>
//                 <th className="px-4 py-3 font-semibold truncate">Category</th>
//                 <th className="px-4 py-3 font-semibold truncate hidden md:table-cell">
//                   Selling Price
//                 </th>
//                 <th className="px-4 py-3 font-semibold truncate">Stock Status</th>
//                 <th className="px-4 py-3 font-semibold truncate">Stock Qty</th>
//                 <th className="px-4 py-3 font-semibold truncate">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-sm text-gray-500">
//               {products.map((product) => (
//                 <tr key={product._id} className="border-t border-gray-500/20 hover:bg-gray-50">
//                   <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
//                     <div className="border border-gray-300 rounded p-2">
//                       <img
//                         src={`http://localhost:5000/images/${product.image[0]}`}
//                         alt="Product"
//                         className="w-16 h-16 object-cover"
//                       />
//                     </div>
//                     <span className="truncate max-sm:hidden w-full">
//                       {product.name}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3 capitalize">{product.category}</td>
//                   <td className="px-4 py-3 hidden md:table-cell">
//                     ${product.offerPrice}
//                   </td>
//                   <td className="px-4 py-3">
//                     <span className={`px-2 py-1 rounded-full text-xs ${getStockStatusClass(product.stockQuantity, product.inStock)}`}>
//                       {product.inStock ? "In Stock" : "Out of Stock"}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3">
//                     {editingStock === product._id ? (
//                       <input
//                         type="number"
//                         value={stockValue}
//                         onChange={(e) => setStockValue(e.target.value)}
//                         className="w-20 p-1 border rounded text-center"
//                         min="0"
//                         autoFocus
//                       />
//                     ) : (
//                       <span className={product.stockQuantity === 0 ? "text-red-600 font-medium" : ""}>
//                         {product.stockQuantity}
//                       </span>
//                     )}
//                   </td>
//                   <td className="px-4 py-3">
//                     <div className="flex flex-col md:flex-row gap-2">
//                       {editingStock === product._id ? (
//                         <>
//                           <button
//                             onClick={() => updateStockQuantity(product._id)}
//                             className="text-green-600 hover:text-green-800 text-xs p-1"
//                           >
//                             Save
//                           </button>
//                           <button
//                             onClick={() => {
//                               setEditingStock(null);
//                               setStockValue("");
//                             }}
//                             className="text-gray-600 hover:text-gray-800 text-xs p-1"
//                           >
//                             Cancel
//                           </button>
//                         </>
//                       ) : (
//                         <>
//                           <button
//                             onClick={() => {
//                               setEditingStock(product._id);
//                               setStockValue(product.stockQuantity);
//                             }}
//                             className="text-blue-600 hover:text-blue-800 text-xs p-1"
//                           >
//                             Edit Qty
//                           </button>
//                           <button
//                             onClick={() => toggleStock(product._id, !product.inStock)}
//                             className={`text-xs p-1 ${
//                               product.inStock 
//                                 ? "text-red-600 hover:text-red-800" 
//                                 : "text-green-600 hover:text-green-800"
//                             }`}
//                           >
//                             {product.inStock ? "Disable" : "Enable"}
//                           </button>
//                         </>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           {products.length === 0 && (
//             <div className="py-8 text-center text-gray-500">
//               No products found. Add some products to see them listed here.
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;

import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";
import { useState } from "react";
import EditProductModal from "./EditProductModal"; // We'll create this component

const ProductList = () => {
  const { products, fetchProducts, axios } = useAppContext();
  const [editingStock, setEditingStock] = useState(null);
  const [stockValue, setStockValue] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", { id, inStock });
      if (data.success) {
        fetchProducts();
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const updateStockQuantity = async (id) => {
    try {
      const { data } = await axios.post("/api/product/stock-quantity", {
        id,
        stockQuantity: parseInt(stockValue) || 0,
      });
      
      if (data.success) {
        fetchProducts();
        setEditingStock(null);
        setStockValue("");
        toast.success("Stock quantity updated successfully");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const { data } = await axios.delete(`/api/product/delete/${id}`);
      if (data.success) {
        fetchProducts();
        toast.success("Product deleted successfully");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditingProduct(null);
    setIsEditModalOpen(false);
  };

  const getStockStatusClass = (quantity, inStock) => {
    if (!inStock) return "bg-red-100 text-red-800";
    if (quantity === 0) return "bg-red-100 text-red-800";
    if (quantity <= 10) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <>
      <div className="flex-1 py-10 flex flex-col justify-between">
        <div className="w-full md:p-10 p-4">
          <h2 className="pb-4 text-lg font-medium">All Products</h2>
          <div className="flex flex-col items-center max-w-6xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
            <table className="md:table-auto table-fixed w-full overflow-hidden">
              <thead className="text-gray-900 text-sm text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold truncate">Product</th>
                  <th className="px-4 py-3 font-semibold truncate">Category</th>
                  <th className="px-4 py-3 font-semibold truncate hidden md:table-cell">
                    Selling Price
                  </th>
                  <th className="px-4 py-3 font-semibold truncate">Stock Status</th>
                  <th className="px-4 py-3 font-semibold truncate">Stock Qty</th>
                  <th className="px-4 py-3 font-semibold truncate">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-500">
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-gray-500/20 hover:bg-gray-50">
                    <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                      <div className="border border-gray-300 rounded p-2">
                        <img
                          src={`http://localhost:5000/images/${product.image[0]}`}
                          alt="Product"
                          className="w-16 h-16 object-cover"
                        />
                      </div>
                      <span className="truncate max-sm:hidden w-full">
                        {product.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 capitalize">{product.category}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      ${product.offerPrice}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStockStatusClass(product.stockQuantity, product.inStock)}`}>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {editingStock === product._id ? (
                        <input
                          type="number"
                          value={stockValue}
                          onChange={(e) => setStockValue(e.target.value)}
                          className="w-20 p-1 border rounded text-center"
                          min="0"
                          autoFocus
                        />
                      ) : (
                        <span className={product.stockQuantity === 0 ? "text-red-600 font-medium" : ""}>
                          {product.stockQuantity}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col md:flex-row gap-2">
                        {editingStock === product._id ? (
                          <>
                            <button
                              onClick={() => updateStockQuantity(product._id)}
                              className="text-green-600 hover:text-green-800 text-xs p-1"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setEditingStock(null);
                                setStockValue("");
                              }}
                              className="text-gray-600 hover:text-gray-800 text-xs p-1"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                setEditingStock(product._id);
                                setStockValue(product.stockQuantity);
                              }}
                              className="text-blue-600 hover:text-blue-800 text-xs p-1"
                            >
                              Edit Qty
                            </button>
                            <button
                              onClick={() => toggleStock(product._id, !product.inStock)}
                              className={`text-xs p-1 ${
                                product.inStock 
                                  ? "text-red-600 hover:text-red-800" 
                                  : "text-green-600 hover:text-green-800"
                              }`}
                            >
                              {product.inStock ? "Disable" : "Enable"}
                            </button>
                            <button
                              onClick={() => openEditModal(product)}
                              className="text-indigo-600 hover:text-indigo-800 text-xs p-1"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteProduct(product._id)}
                              className="text-red-600 hover:text-red-800 text-xs p-1"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {products.length === 0 && (
              <div className="py-8 text-center text-gray-500">
                No products found. Add some products to see them listed here.
              </div>
            )}
          </div>
        </div>
      </div>

      {isEditModalOpen && (
        <EditProductModal 
          product={editingProduct} 
          onClose={closeEditModal} 
          onProductUpdated={fetchProducts}
        />
      )}
    </>
  );
};

export default ProductList;