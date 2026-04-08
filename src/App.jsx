// // import { Routes, Route, useLocation } from "react-router-dom";
// // import Products from "./pages/Products";
// // import SingleProduct from "./pages/SingleProduct";
// // import Home from "./pages/Home";
// // import Cart from "./pages/Cart";
// // import Navbar from "./components/Navbar";
// // import { Toaster } from "react-hot-toast";
// // import Footer from "./components/Footer";
// // import { useAppContext } from "./context/appContext";
// // import Auth from "./modals/Auth";
// // import ProductCategory from "./pages/ProductCategory";
// // import Address from "./pages/Address";
// // import MyOrders from "./pages/MyOrders";
// // import SellerLogin from "./components/seller/SellerLogin";
// // import SellerLayout from "./pages/seller/SellerLayout";
// // import AddProduct from "./pages/seller/AddProduct";
// // import ProductList from "./pages/seller/ProductList";
// // import Orders from "./pages/seller/Orders";
// // import Analytics from "./pages/seller/Analytics";
// // import Users from "./pages/seller/Users"; // Add this import
// // import UserDetails from "./pages/seller/UserDetails"; // Add this import
// // import PaymentSuccess from "./components/PaymentSuccess";

// // const App = () => {
// //   const isSellerPath = useLocation().pathname.includes("seller");
// //   const { showUserLogin, isSeller } = useAppContext();
  
// //   return (
// //     <div className="text-default min-h-screen">
// //       {isSellerPath ? null : <Navbar />}
// //       {showUserLogin ? <Auth /> : null}
// //       <Toaster />
// //       <div
// //         className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
// //       >
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/products" element={<Products />} />
// //           <Route path="/products/:category" element={<ProductCategory />} />
// //           <Route path="/product/:category/:id" element={<SingleProduct />} />
// //           <Route path="/cart" element={<Cart />} />
// //           <Route path="/add-address" element={<Address />} />
// //           <Route path="/my-orders" element={<MyOrders />} />
// //           <Route path="/payment-success" element={<PaymentSuccess />} />
          
// //           {/* Seller Routes */}
// //           <Route
// //             path="/seller"
// //             element={isSeller ? <SellerLayout /> : <SellerLogin />}
// //           >
// //             <Route index element={isSeller ? <AddProduct /> : null} />
// //             <Route
// //               path="product-list"
// //               element={isSeller ? <ProductList /> : null}
// //             />
// //             <Route path="orders" element={isSeller ? <Orders /> : null} />
// //             <Route path="analytics" element={isSeller ? <Analytics /> : null} />
// //             <Route path="users" element={isSeller ? <Users /> : null} />
// //             <Route path="user-details/:userId" element={isSeller ? <UserDetails /> : null} />
// //           </Route>
// //         </Routes>
// //       </div>
// //       {isSellerPath ? null : <Footer />}
// //     </div>
// //   );
// // };

// // export default App;











// import { Routes, Route, useLocation } from "react-router-dom";
// import Products from "./pages/Products";
// import SingleProduct from "./pages/SingleProduct";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import Navbar from "./components/Navbar";
// import { Toaster } from "react-hot-toast";
// import Footer from "./components/Footer";
// import { useAppContext } from "./context/appContext";
// import Auth from "./modals/Auth";
// import ProductCategory from "./pages/ProductCategory";
// import Address from "./pages/Address";
// import MyOrders from "./pages/MyOrders";
// import SellerLogin from "./components/seller/SellerLogin";
// import SellerLayout from "./pages/seller/SellerLayout";
// import AddProduct from "./pages/seller/AddProduct";
// import ProductList from "./pages/seller/ProductList";
// import Orders from "./pages/seller/Orders";
// import Analytics from "./pages/seller/Analytics";
// import Users from "./pages/seller/Users";
// import UserDetails from "./pages/seller/UserDetails";
// import LowStock from "./pages/seller/LowStock"; // Add this import
// import PaymentSuccess from "./components/PaymentSuccess";

// const App = () => {
//   const isSellerPath = useLocation().pathname.includes("seller");
//   const { showUserLogin, isSeller } = useAppContext();
  
//   return (
//     <div className="text-default min-h-screen">
//       {isSellerPath ? null : <Navbar />}
//       {showUserLogin ? <Auth /> : null}
//       <Toaster />
//       <div
//         className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
//       >
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="/products/:category" element={<ProductCategory />} />
//           <Route path="/product/:category/:id" element={<SingleProduct />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/add-address" element={<Address />} />
//           <Route path="/my-orders" element={<MyOrders />} />
//           <Route path="/payment-success" element={<PaymentSuccess />} />
          
//           {/* Seller Routes */}
//           <Route
//             path="/seller"
//             element={isSeller ? <SellerLayout /> : <SellerLogin />}
//           >
//             <Route index element={isSeller ? <AddProduct /> : null} />
//             <Route
//               path="product-list"
//               element={isSeller ? <ProductList /> : null}
//             />
//             <Route path="orders" element={isSeller ? <Orders /> : null} />
//             <Route path="analytics" element={isSeller ? <Analytics /> : null} />
//             <Route path="users" element={isSeller ? <Users /> : null} />
//             <Route path="user-details/:userId" element={isSeller ? <UserDetails /> : null} />
//             <Route path="low-stock" element={isSeller ? <LowStock /> : null} /> {/* Add this route */}
//           </Route>
//         </Routes>
//       </div>
//       {isSellerPath ? null : <Footer />}
//     </div>
//   );
// };

// export default App;















import { Routes, Route, useLocation } from "react-router-dom";
import Products from "./pages/Products";
import SingleProduct from "./pages/SingleProduct";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/appContext";
import Auth from "./modals/Auth";
import ProductCategory from "./pages/ProductCategory";
import Address from "./pages/Address";
import MyOrders from "./pages/MyOrders";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import Blog from "./pages/Blog";
import Partners from "./pages/Partners";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import Analytics from "./pages/seller/Analytics";
import Users from "./pages/seller/Users";
import UserDetails from "./pages/seller/UserDetails";
import LowStock from "./pages/seller/LowStock";
import PaymentSuccess from "./components/PaymentSuccess";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller } = useAppContext();

  return (
    <div className="text-default min-h-screen">
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <Auth /> : null}
      <Toaster />
      <div
        className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/product/:category/:id" element={<SingleProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<Address />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          
          {/* Static Pages Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/partners" element={<Partners />} />

          {/* Seller Routes - Moved outside to avoid nesting issues */}
          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path="product-list" element={isSeller ? <ProductList /> : null} />
            <Route path="orders" element={isSeller ? <Orders /> : null} />
            <Route path="analytics" element={isSeller ? <Analytics /> : null} />
            <Route path="users" element={isSeller ? <Users /> : null} />
            <Route path="user-details/:userId" element={isSeller ? <UserDetails /> : null} />
            <Route path="low-stock" element={isSeller ? <LowStock /> : null} />
          </Route>
        </Routes>
      </div>
      {isSellerPath ? null : <Footer />}
    </div>
  );
};

export default App;