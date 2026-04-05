import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets, categories } from "../../assets/assets";

const EditProductModal = ({ product, onClose, onProductUpdated }) => {
  const { axios } = useAppContext();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    offerPrice: "",
    stockQuantity: ""
  });
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        category: product.category || "",
        price: product.price || "",
        offerPrice: product.offerPrice || "",
        stockQuantity: product.stockQuantity || ""
      });
    }
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e, index) => {
    const updatedFiles = [...files];
    updatedFiles[index] = e.target.files[0];
    setFiles(updatedFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("description", formData.description);
      submitData.append("category", formData.category);
      submitData.append("price", formData.price);
      submitData.append("offerPrice", formData.offerPrice);
      submitData.append("stockQuantity", formData.stockQuantity);

      // Only append files that were actually changed
      files.forEach((file, index) => {
        if (file) {
          submitData.append("image", file);
        }
      });

      const { data } = await axios.put(`/api/product/update/${product._id}`, submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (data.success) {
        toast.success("Product updated successfully");
        onProductUpdated();
        onClose();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!product) return null;

  return (
    // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Edit Product</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="text-base font-medium">Product Image</p>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                {Array(4).fill("").map((_, index) => (
                  <label key={index} htmlFor={`edit-image${index}`}>
                    <input
                      onChange={(e) => handleFileChange(e, index)}
                      accept="image/*"
                      type="file"
                      id={`edit-image${index}`}
                      hidden
                    />
                    <img
                      className="max-w-24 cursor-pointer"
                      src={
                        files[index]
                          ? URL.createObjectURL(files[index])
                          : product.image && product.image[index]
                          ? `http://localhost:5000/images/${product.image[index]}`
                          : assets.upload_area
                      }
                      alt="uploadArea"
                      width={100}
                      height={100}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-base font-medium">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full outline-none py-2 px-3 rounded border border-gray-500/40"
                required
              />
            </div>

            <div>
              <label className="text-base font-medium">Product Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full outline-none py-2 px-3 rounded border border-gray-500/40 resize-none"
                required
              />
            </div>

            <div>
              <label className="text-base font-medium">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full outline-none py-2 px-3 rounded border border-gray-500/40"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat, index) => (
                  <option value={cat.path} key={index}>
                    {cat.path}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-base font-medium">Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full outline-none py-2 px-3 rounded border border-gray-500/40"
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="text-base font-medium">Offer Price</label>
                <input
                  type="number"
                  name="offerPrice"
                  value={formData.offerPrice}
                  onChange={handleInputChange}
                  className="w-full outline-none py-2 px-3 rounded border border-gray-500/40"
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="text-base font-medium">Stock Quantity</label>
                <input
                  type="number"
                  name="stockQuantity"
                  value={formData.stockQuantity}
                  onChange={handleInputChange}
                  className="w-full outline-none py-2 px-3 rounded border border-gray-500/40"
                  required
                  min="0"
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 disabled:opacity-50"
              >
                {isLoading ? "Updating..." : "Update Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProductModal;