import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import StockNotificationBell from "../seller/StockNotificationBell";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

const SellerLayout = () => {
  const { isSeller, setIsSeller, axios, navigate } = useAppContext();
  const [lowStockCount, setLowStockCount] = useState(0);
  
  const sidebarLinks = [
    { name: "Add Product", path: "/seller", icon: assets.add_icon },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: assets.product_list_icon,
    },
    { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
    { 
      name: "Analytics", 
      path: "/seller/analytics", 
      icon: assets.analytics_icon || assets.product_list_icon
    },
    { 
      name: "Users", 
      path: "/seller/users", 
      icon: assets.users_icon || assets.product_list_icon
    },
    { 
      name: "Low Stock", 
      path: "/seller/low-stock", 
      icon: assets.low_stock_icon || assets.product_list_icon
    },
  ];

  useEffect(() => {
    fetchLowStockCount();
    const interval = setInterval(fetchLowStockCount, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const fetchLowStockCount = async () => {
    try {
      const { data } = await axios.get("/api/stock/statistics");
      if (data.success) {
        setLowStockCount(data.data.lowStockCount + data.data.criticalStockCount);
      }
    } catch (error) {
      console.error("Error fetching low stock count:", error);
    }
  };

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success("Logged out successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("Failed to logout");
      console.error(error);
    }
  };
  
  return (
    <>
      <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300">
        <Link to={"/"}>
          <h1 className="text-2xl font-semibold">Grocery Store App</h1>
        </Link>
        <div className="flex items-center gap-5 text-gray-500">
          {/* Stock Notification Bell */}
          <StockNotificationBell />
          
          <p>Hi! Admin</p>
          <button
            onClick={logout}
            className="border rounded-full text-sm px-4 py-1 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="flex">
        <div className="md:w-64 w-16 border-r h-[95vh] text-base border-gray-300 pt-4 flex flex-col">
          {sidebarLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/seller"}
              className={({ isActive }) => `flex items-center py-3 px-4 gap-3 relative
                ${
                  isActive
                    ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-indigo-500 text-indigo-500"
                    : "hover:bg-gray-100/90 border-white"
                }`}
            >
              <img src={item.icon} alt="" className="w-7 h-7" />
              <p className="md:block hidden text-center">{item.name}</p>
              
              {/* Low Stock Badge on sidebar link */}
              {item.name === "Low Stock" && lowStockCount > 0 && (
                <span className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {lowStockCount}
                </span>
              )}
            </NavLink>
          ))}
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default SellerLayout;