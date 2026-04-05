// import { useContext, useEffect, useState } from "react";
// import { AppContext, useAppContext } from "../../context/AppContext";
// import { assets, dummyOrders } from "../../assets/assets";
// import toast from "react-hot-toast";

// const Orders = () => {
//   const boxIcon =
//     "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/boxIcon.svg";

//   const [orders, setOrders] = useState([]);
//   const { axios } = useContext(AppContext);
//   const fetchOrders = async () => {
//     try {
//       const { data } = await axios.get("/api/order/seller");
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };
//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   return (
//     <div className="md:p-10 p-4 space-y-4">
//       <h2 className="text-lg font-medium">Orders List</h2>
//       {orders.map((order, index) => (
//         <div
//           key={index}
//           className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800"
//         >
//           <div className="flex gap-5">
//             <img
//               className="w-12 h-12 object-cover opacity-60"
//               src={`http://localhost:5000/images/${order.items[0].product.image[0]}`}
//               alt="boxIcon"
//             />
//             <>
//               {order.items.map((item, index) => (
//                 <div key={index} className="flex flex-col justify-center">
//                   <p className="font-medium">
//                     {item.product.name}{" "}
//                     <span
//                       className={`text-indigo-500 ${
//                         item.quantity < 2 && "hidden"
//                       }`}
//                     >
//                       x {item.quantity}
//                     </span>
//                   </p>
//                 </div>
//               ))}
//             </>
//           </div>

//           <div className="text-sm">
//             <p className="font-medium mb-1">
//               {order.address.firstName} {order.address.lastName}
//             </p>
//             <p>
//               {order.address.street}, {order.address.city},{" "}
//               {order.address.state},{order.address.zipcode},{" "}
//               {order.address.country}
//             </p>
//           </div>

//           <p className="font-medium text-base my-auto text-black/70">
//             ${order.amount}
//           </p>

//           <div className="flex flex-col text-sm">
//             <p>Method: {order.paymentType}</p>
//             <p>Date: {order.orderDate}</p>
//             <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };
// export default Orders;




import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { dummyOrders } from "../../assets/assets";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({
    show: false,
    orderId: null,
    currentStatus: null,
    newStatus: null,
    type: 'payment' // 'payment' or 'status'
  });
  const [filter, setFilter] = useState('all'); // 'all', 'paid', 'pending'
  const [searchTerm, setSearchTerm] = useState('');
  
  const { axios } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data } = await axios.get("/api/order/seller");
      
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
        setOrders(dummyOrders);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error("Using sample data - Failed to connect to server");
      setOrders(dummyOrders);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      
      const isPaid = newStatus === "Paid";
      
      const { data } = await axios.post("/api/order/update-payment", {
        orderId,
        isPaid
      });

      if (data.success) {
        setOrders(prevOrders => 
          prevOrders.map(order => 
            order._id === orderId 
              ? { ...order, isPaid }
              : order
          )
        );
        toast.success(`Payment status updated to ${newStatus}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error updating payment status:", error);
      toast.error(error.response?.data?.message || "Failed to update payment status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      
      const { data } = await axios.post("/api/order/update-status", {
        orderId,
        status: newStatus
      });

      if (data.success) {
        setOrders(prevOrders => 
          prevOrders.map(order => 
            order._id === orderId 
              ? { ...order, status: newStatus }
              : order
          )
        );
        toast.success(`Order status updated to ${newStatus}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error(error.response?.data?.message || "Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const confirmStatusChange = (orderId, currentStatus, newStatus, type) => {
    setConfirmDialog({
      show: true,
      orderId,
      currentStatus,
      newStatus,
      type
    });
  };

  const getFilteredOrders = () => {
    let filtered = [...orders];
    
    // Apply payment filter
    if (filter === 'paid') {
      filtered = filtered.filter(order => order.isPaid);
    } else if (filter === 'pending') {
      filtered = filtered.filter(order => !order.isPaid);
    }
    
    // Apply search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(order => 
        order._id?.toLowerCase().includes(term) ||
        order.address?.firstName?.toLowerCase().includes(term) ||
        order.address?.lastName?.toLowerCase().includes(term) ||
        order.address?.email?.toLowerCase().includes(term) ||
        order.items?.some(item => item.product?.name?.toLowerCase().includes(term))
      );
    }
    
    return filtered;
  };

  const PaymentConfirmDialog = () => {
    if (!confirmDialog.show) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-sm mx-4 shadow-xl">
          <h3 className="text-lg font-semibold mb-4">
            {confirmDialog.type === 'payment' ? 'Confirm Payment Status Change' : 'Confirm Order Status Change'}
          </h3>
          <p className="text-gray-600 mb-6">
            Are you sure you want to change{' '}
            {confirmDialog.type === 'payment' ? 'payment status' : 'order status'} from{' '}
            <span className="font-medium text-indigo-600">{confirmDialog.currentStatus}</span> to{' '}
            <span className="font-medium text-indigo-600">{confirmDialog.newStatus}</span>?
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setConfirmDialog({ show: false, orderId: null, currentStatus: null, newStatus: null, type: 'payment' })}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md transition"
            >
              Cancel
            </button>
            <button
              onClick={async () => {
                if (confirmDialog.type === 'payment') {
                  await handlePaymentStatusChange(confirmDialog.orderId, confirmDialog.newStatus);
                } else {
                  await handleOrderStatusChange(confirmDialog.orderId, confirmDialog.newStatus);
                }
                setConfirmDialog({ show: false, orderId: null, currentStatus: null, newStatus: null, type: 'payment' });
              }}
              className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className="md:p-10 p-4 flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  const filteredOrders = getFilteredOrders();

  return (
    <>
      <PaymentConfirmDialog />
      
      <div className="md:p-10 p-4 space-y-4">
        {/* Header with filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Orders List</h2>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-3 pr-8 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              )}
            </div>
            
            {/* Filter dropdown */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Orders</option>
              <option value="paid">Paid Only</option>
              <option value="pending">Pending Only</option>
            </select>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-semibold">{orders.length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Paid Orders</p>
            <p className="text-2xl font-semibold text-green-600">
              {orders.filter(o => o.isPaid).length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500">Pending Payments</p>
            <p className="text-2xl font-semibold text-yellow-600">
              {orders.filter(o => !o.isPaid).length}
            </p>
          </div>
        </div>

        {/* Show message if no orders match filters */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-10 bg-gray-50 rounded-lg">
            <img 
              className="w-24 h-24 mx-auto opacity-40 mb-4" 
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/boxIcon.svg" 
              alt="No orders" 
            />
            <p className="text-gray-500">
              {orders.length === 0 ? 'No orders found' : 'No orders match your filters'}
            </p>
            {orders.length > 0 && (
              <button
                onClick={() => {
                  setFilter('all');
                  setSearchTerm('');
                }}
                className="mt-4 text-indigo-500 hover:text-indigo-600 text-sm"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* Orders list */}
        {filteredOrders.map((order, index) => (
          <div
            key={order._id || index}
            className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-start gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800 hover:shadow-md transition"
          >
            <div className="flex gap-5">
              <img
                className="w-12 h-12 object-cover opacity-60"
                src={order.items[0]?.product?.image?.[0] 
                  ? `http://localhost:5000/images/${order.items[0].product.image[0]}`
                  : "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/boxIcon.svg"
                }
                alt="product"
                onError={(e) => {
                  e.target.src = "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/boxIcon.svg";
                }}
              />
              <div className="flex flex-col">
                <p className="text-xs text-gray-400 mb-1">Order #{order._id?.slice(-8) || 'N/A'}</p>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1">
                    <p className="font-medium">
                      {item.product?.name || "Product"}
                      {item.quantity > 1 && (
                        <span className="text-indigo-500 ml-1">
                          x {item.quantity}
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-sm">
              <p className="font-medium mb-1">
                {order.address?.firstName || "Customer"} {order.address?.lastName || ""}
              </p>
              <p className="text-gray-500 text-xs mb-1">{order.address?.email || ""}</p>
              <p className="text-gray-500 text-xs">{order.address?.phone || ""}</p>
              <p className="mt-2 text-xs">
                {order.address?.street || "Address"}, {order.address?.city || ""}, {" "}
                {order.address?.state || ""}, {order.address?.zipCode || order.address?.zipcode || ""}, {" "}
                {order.address?.country || ""}
              </p>
            </div>

            <p className="font-medium text-base my-auto text-black/70">
              ${order.amount?.toFixed(2) || "0.00"}
            </p>

            <div className="flex flex-col text-sm space-y-3">
              <div>
                <p className="text-gray-500">Method: {order.paymentType || "N/A"}</p>
                <p className="text-gray-500">Date: {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}</p>
              </div>
              
              {/* Payment Status Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Payment:</span>
                <select
                  value={order.isPaid ? "Paid" : "Pending"}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    const currentStatus = order.isPaid ? "Paid" : "Pending";
                    if (newStatus !== currentStatus) {
                      confirmStatusChange(order._id, currentStatus, newStatus, 'payment');
                    }
                  }}
                  disabled={updatingOrderId === order._id}
                  className={`text-sm border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    order.isPaid 
                      ? 'bg-green-50 text-green-700 border-green-300' 
                      : 'bg-yellow-50 text-yellow-700 border-yellow-300'
                  } ${updatingOrderId === order._id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <option value="Pending" className="text-yellow-700 bg-yellow-50">Pending</option>
                  <option value="Paid" className="text-green-700 bg-green-50">Paid</option>
                </select>
                {updatingOrderId === order._id && (
                  <span className="inline-block w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                )}
              </div>

              {/* Order Status Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Status:</span>
                <select
                  value={order.status || "Order Placed"}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    const currentStatus = order.status || "Order Placed";
                    if (newStatus !== currentStatus) {
                      confirmStatusChange(order._id, currentStatus, newStatus, 'status');
                    }
                  }}
                  disabled={updatingOrderId === order._id}
                  className={`text-sm border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    updatingOrderId === order._id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <option value="Order Placed">📦 Order Placed</option>
                  <option value="Processing">⚙️ Processing</option>
                  <option value="Shipped">🚚 Shipped</option>
                  <option value="Delivered">✅ Delivered</option>
                  <option value="Cancelled">❌ Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        {/* Refresh button */}
        <div className="flex justify-end mt-4">
          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 px-4 py-2 text-sm text-indigo-600 hover:text-indigo-700 border border-indigo-200 rounded-md hover:bg-indigo-50 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Orders
          </button>
        </div>
      </div>
    </>
  );
};

export default Orders;