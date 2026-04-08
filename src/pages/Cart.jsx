// // import { useEffect, useState } from "react";
// // import { useAppContext } from "../context/AppContext";
// // import { dummyAddress } from "../assets/assets";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // const Cart = () => {
// //   const {
// //     products,
// //     navigate,
// //     cartCount,
// //     totalCartAmount,
// //     cartItems,
// //     setCartItems,
// //     removeFromCart,
// //     updateCartItem,
// //     axios,
// //     user,
// //   } = useAppContext();

// //   // state to store the products available in cart
// //   const [cartArray, setCartArray] = useState([]);
// //   // state to address
// //   const [address, setAddress] = useState([]);
// //   const [showAddress, setShowAddress] = useState(false);
// //   // state for selected address
// //   const [selectedAddress, setSelectedAddress] = useState(null);
// //   const [paymentOption, setPaymentOption] = useState("COD");

// //   const getCart = () => {
// //     let tempArray = [];
// //     for (const key in cartItems) {
// //       const product = products.find((product) => product._id === key);
// //       product.quantity = cartItems[key];
// //       tempArray.push(product);
// //     }
// //     setCartArray(tempArray);
// //   };

// //   const getAddress = async () => {
// //     try {
// //       const { data } = await axios.get("/api/address/get");
// //       if (data.success) {
// //         setAddress(data.addresses);
// //         if (data.addresses.length > 0) {
// //           setSelectedAddress(data.addresses[0]);
// //         }
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       toast.error(error.message);
// //     }
// //   };
// //   useEffect(() => {
// //     if (user) {
// //       getAddress();
// //     }
// //   }, [user]);

// //   useEffect(() => {
// //     if (products.length > 0 && cartItems) {
// //       getCart();
// //     }
// //   }, [products, cartItems]);
// //   const placeOrder = async () => {
// //     try {
// //       if (!selectedAddress) {
// //         return toast.error("Please select an address");
// //       }
// //       // place order with cod
// //       if (paymentOption === "COD") {
// //         const { data } = await axios.post("/api/order/cod", {
// //           items: cartArray.map((item) => ({
// //             product: item._id,
// //             quantity: item.quantity,
// //           })),
// //           address: selectedAddress._id,
// //         });
// //         if (data.success) {
// //           toast.success(data.message);
// //           setCartItems({});
// //           navigate("/my-orders");
// //         } else {
// //           toast.error(data.message);
// //         }
// //       }
// //     } catch (error) {
// //       toast.error(error.message);
// //     }
// //   };
// //   return products.length > 0 && cartItems ? (
// //     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
// //       <div className="flex-1 max-w-4xl">
// //         <h1 className="text-3xl font-medium mb-6">
// //           Shopping Cart{" "}
// //           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
// //         </h1>

// //         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
// //           <p className="text-left">Product Details</p>
// //           <p className="text-center">Subtotal</p>
// //           <p className="text-center">Action</p>
// //         </div>

// //         {cartArray.map((product, index) => (
// //           <div
// //             key={index}
// //             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
// //           >
// //             <div className="flex items-center md:gap-6 gap-3">
// //               <div
// //                 onClick={() => {
// //                   navigate(`product/${product.category}/${product._id}`);
// //                   scrollTo(0, 0);
// //                 }}
// //                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded cusror-pointer"
// //               >
// //                 <img
// //                   className="max-w-full h-full object-cover"
// //                   src={`http://localhost:5000/images/${product.image[0]}`}
// //                   alt={product.name}
// //                 />
// //               </div>
// //               <div>
// //                 <p className="hidden md:block font-semibold">{product.name}</p>
// //                 <div className="font-normal text-gray-500/70">
// //                   <p>
// //                     Weight: <span>{product.weight || "N/A"}</span>
// //                   </p>
// //                   <div className="flex items-center">
// //                     <p>Qty:</p>
// //                     <select
// //                       onChange={(e) =>
// //                         updateCartItem(product._id, Number(e.target.value))
// //                       }
// //                       value={cartItems[product._id]}
// //                       className="outline-none"
// //                     >
// //                       {Array(
// //                         cartItems[product._id] > 9 ? cartItems[product._id] : 9
// //                       )
// //                         .fill("")
// //                         .map((_, index) => (
// //                           <option key={index} value={index + 1}>
// //                             {index + 1}
// //                           </option>
// //                         ))}
// //                     </select>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //             <p className="text-center">
// //               ${product.offerPrice * product.quantity}
// //             </p>
// //             <button
// //               onClick={() => removeFromCart(product._id)}
// //               className="cursor-pointer mx-auto"
// //             >
// //               <svg
// //                 width="20"
// //                 height="20"
// //                 viewBox="0 0 20 20"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
// //                   stroke="#FF532E"
// //                   strokeWidth="1.5"
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                 />
// //               </svg>
// //             </button>
// //           </div>
// //         ))}

// //         <button
// //           onClick={() => navigate("/products")}
// //           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
// //         >
// //           <svg
// //             width="15"
// //             height="11"
// //             viewBox="0 0 15 11"
// //             fill="none"
// //             xmlns="http://www.w3.org/2000/svg"
// //           >
// //             <path
// //               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
// //               stroke="#615fff"
// //               strokeWidth="1.5"
// //               strokeLinecap="round"
// //               strokeLinejoin="round"
// //             />
// //           </svg>
// //           Continue Shopping
// //         </button>
// //       </div>
// //       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
// //         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
// //         <hr className="border-gray-300 my-5" />
// //         <div className="mb-6">
// //           <p className="text-sm font-medium uppercase">Delivery Address</p>
// //           <div className="relative flex justify-between items-start mt-2">
// //             <p className="text-gray-500">
// //               {selectedAddress
// //                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
// //                 : "No Address Found"}
// //             </p>
// //             <button
// //               onClick={() => setShowAddress(!showAddress)}
// //               className="text-indigo-500 hover:underline cursor-pointer"
// //             >
// //               Change
// //             </button>
// //             {showAddress && (
// //               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full">
// //                 {address.map((address, index) => (
// //                   <p
// //                     key={index}
// //                     onClick={() => {
// //                       setSelectedAddress(address);
// //                       setShowAddress(false);
// //                     }}
// //                     className="text-gray-500 p-2 hover:bg-gray-100"
// //                   >
// //                     {address.street}, {address.city}, {address.state},{" "}
// //                     {address.country},
// //                   </p>
// //                 ))}
// //                 <p
// //                   onClick={() => navigate("/add-address")}
// //                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10"
// //                 >
// //                   Add address
// //                 </p>
// //               </div>
// //             )}
// //           </div>

// //           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

// //           <select
// //             onChange={(e) => setPaymentOption(e.target.value)}
// //             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
// //           >
// //             <option value="COD">Cash On Delivery</option>
// //             <option value="Online">Online Payment</option>
// //           </select>
// //         </div>

// //         <hr className="border-gray-300" />

// //         <div className="text-gray-500 mt-4 space-y-2">
// //           <p className="flex justify-between">
// //             <span>Price</span>
// //             <span>${totalCartAmount()}</span>
// //           </p>
// //           <p className="flex justify-between">
// //             <span>Shipping Fee</span>
// //             <span className="text-green-600">Free</span>
// //           </p>
// //           <p className="flex justify-between">
// //             <span>Tax (2%)</span>
// //             <span>${(totalCartAmount() * 2) / 100}</span>
// //           </p>
// //           <p className="flex justify-between text-lg font-medium mt-3">
// //             <span>Total Amount:</span>
// //             <span>${totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
// //           </p>
// //         </div>

// //         <button
// //           onClick={placeOrder}
// //           className="w-full py-3 mt-6 cursor-pointer bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition"
// //         >
// //           {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
// //         </button>
// //       </div>
// //     </div>
// //   ) : null;
// // };
// // export default Cart;

// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext.jsx";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Cart = () => {
//   const {
//     products,
//     navigate,
//     cartCount,
//     totalCartAmount,
//     cartItems,
//     setCartItems,
//     removeFromCart,
//     updateCartItem,
//     axios,
//     user,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [address, setAddress] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");
//   const [isProcessing, setIsProcessing] = useState(false);

//   const getCart = () => {
//     let tempArray = [];
//     for (const key in cartItems) {
//       const product = products.find((product) => product._id === key);
//       if (product) {
//         product.quantity = cartItems[key];
//         tempArray.push(product);
//       }
//     }
//     setCartArray(tempArray);
//   };

//   const getAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddress(data.addresses);
//         if (data.addresses.length > 0) {
//           setSelectedAddress(data.addresses[0]);
//         }
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getAddress();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (products.length > 0 && cartItems) {
//       getCart();
//     }
//   }, [products, cartItems]);

//   const initiatePaypalPayment = async () => {
//     try {
//       setIsProcessing(true);

//       if (!selectedAddress) {
//         toast.error("Please select an address");
//         setIsProcessing(false);
//         return;
//       }

//       const orderData = {
//         items: cartArray.map((item) => ({
//           product: item._id,
//           quantity: item.quantity,
//         })),
//         address: selectedAddress._id,
//         totalAmount: totalCartAmount() + (totalCartAmount() * 2) / 100,
//       };

//       const { data } = await axios.post(
//         "/api/payment/create-paypal-order",
//         orderData,
//       );

//       if (data.success && data.approvalUrl) {
//         // Redirect to PayPal for payment
//         window.location.href = data.approvalUrl;
//       } else {
//         toast.error("Failed to initiate PayPal payment");
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   const placeOrder = async () => {
//     try {
//       if (!selectedAddress) {
//         return toast.error("Please select an address");
//       }

//       if (paymentOption === "COD") {
//         const { data } = await axios.post("/api/order/cod", {
//           items: cartArray.map((item) => ({
//             product: item._id,
//             quantity: item.quantity,
//           })),
//           address: selectedAddress._id,
//         });
//         if (data.success) {
//           toast.success(data.message);
//           setCartItems({});
//           navigate("/my-orders");
//         } else {
//           toast.error(data.message);
//         }
//       } else if (paymentOption === "Online") {
//         await initiatePaypalPayment();
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   // Check for PayPal return URL parameters (success or cancellation)
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const paymentSuccess = urlParams.get("paymentSuccess");
//     const orderId = urlParams.get("orderId");

//     if (paymentSuccess === "true" && orderId) {
//       toast.success("Payment successful! Your order has been placed.");
//       setCartItems({});
//       navigate("/my-orders");
//     } else if (paymentSuccess === "false") {
//       toast.error("Payment was cancelled or failed.");
//     }
//   }, []);

//   return products.length > 0 && cartItems ? (
//     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
//       <div className="flex-1 max-w-4xl">
//         <h1 className="text-3xl font-medium mb-6">
//           Shopping Cart{" "}
//           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
//         </h1>

//         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//           <p className="text-left">Product Details</p>
//           <p className="text-center">Subtotal</p>
//           <p className="text-center">Action</p>
//         </div>

//         {cartArray.map((product, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
//           >
//             <div className="flex items-center md:gap-6 gap-3">
//               <div
//                 onClick={() => {
//                   navigate(`/product/${product.category}/${product._id}`);
//                   scrollTo(0, 0);
//                 }}
//                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
//               >
//                 <img
//                   className="max-w-full h-full object-cover"
//                   src={`http://localhost:5000/images/${product.image[0]}`}
//                   alt={product.name}
//                 />
//               </div>
//               <div>
//                 <p className="hidden md:block font-semibold">{product.name}</p>
//                 <div className="font-normal text-gray-500/70">
//                   <p>
//                     Weight: <span>{product.weight || "N/A"}</span>
//                   </p>
//                   <div className="flex items-center">
//                     <p>Qty:</p>
//                     <select
//                       onChange={(e) =>
//                         updateCartItem(product._id, Number(e.target.value))
//                       }
//                       value={cartItems[product._id]}
//                       className="outline-none"
//                     >
//                       {Array(
//                         cartItems[product._id] > 9 ? cartItems[product._id] : 9,
//                       )
//                         .fill("")
//                         .map((_, index) => (
//                           <option key={index} value={index + 1}>
//                             {index + 1}
//                           </option>
//                         ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <p className="text-center">
//               Rs.{product.offerPrice * product.quantity}
//             </p>
//             <button
//               onClick={() => removeFromCart(product._id)}
//               className="cursor-pointer mx-auto"
//             >
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
//                   stroke="#FF532E"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={() => navigate("/products")}
//           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
//         >
//           <svg
//             width="15"
//             height="11"
//             viewBox="0 0 15 11"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
//               stroke="#615fff"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//           Continue Shopping
//         </button>
//       </div>
//       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
//         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
//         <hr className="border-gray-300 my-5" />
//         <div className="mb-6">
//           <p className="text-sm font-medium uppercase">Delivery Address</p>
//           <div className="relative flex justify-between items-start mt-2">
//             <p className="text-gray-500">
//               {selectedAddress
//                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
//                 : "No Address Found"}
//             </p>
//             <button
//               onClick={() => setShowAddress(!showAddress)}
//               className="text-indigo-500 hover:underline cursor-pointer"
//             >
//               Change
//             </button>
//             {/* {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-10">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state},{" "}
//                     {address.country},
//                   </p>
//                 ))}
//                 <p
//                   onClick={() => navigate("/add-address")}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10"
//                 >
//                   Add address
//                 </p>
//               </div>
//             )} */}

//             {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state},{" "}
//                     {address.country}
//                   </p>
//                 ))}
//                 {/* FIXED VERSION - Add border top for separation */}
//                 <div
//                   onClick={(e) => {
//                     e.stopPropagation(); // Stop event from bubbling up
//                     setShowAddress(false); // Close the dropdown
//                     // Small delay to ensure dropdown closes before navigation
//                     setTimeout(() => {
//                       navigate("/add-address");
//                     }, 50);
//                   }}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
//                 >
//                   + Add New Address
//                 </div>
//               </div>
//             )}
//           </div>

//           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

//           <select
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
//           >
//             <option value="COD">Cash On Delivery</option>
//             <option value="Online">PayPal</option>
//           </select>

//           {paymentOption === "Online" && (
//             <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
//               <p className="text-sm text-blue-700">
//                 You will be redirected to PayPal to complete your payment
//                 securely.
//               </p>
//             </div>
//           )}
//         </div>

//         <hr className="border-gray-300" />

//         <div className="text-gray-500 mt-4 space-y-2">
//           <p className="flex justify-between">
//             <span>Price</span>
//             <span>Rs.{totalCartAmount()}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Shipping Fee</span>
//             <span className="text-green-600">Free</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (2%)</span>
//             <span>Rs.{(totalCartAmount() * 2) / 100}</span>
//           </p>
//           <p className="flex justify-between text-lg font-medium mt-3">
//             <span>Total Amount:</span>
//             <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
//           </p>
//         </div>

//         <button
//           onClick={placeOrder}
//           disabled={isProcessing}
//           className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
//             isProcessing
//               ? "bg-gray-400 text-white cursor-not-allowed"
//               : "bg-indigo-500 text-white hover:bg-indigo-600"
//           }`}
//         >
//           {isProcessing
//             ? "Processing..."
//             : paymentOption === "COD"
//               ? "Place Order"
//               : "Proceed to PayPal"}
//         </button>
//       </div>
//     </div>
//   ) : null;
// };

// export default Cart;















































// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext.jsx";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Cart = () => {
//   const {
//     products,
//     navigate,
//     cartCount,
//     totalCartAmount,
//     cartItems,
//     setCartItems,
//     removeFromCart,
//     updateCartItem,
//     axios,
//     user,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [address, setAddress] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");
//   const [isProcessing, setIsProcessing] = useState(false);

//   const getCart = () => {
//     let tempArray = [];
//     for (const key in cartItems) {
//       const product = products.find((product) => product._id === key);
//       if (product) {
//         product.quantity = cartItems[key];
//         tempArray.push(product);
//       }
//     }
//     setCartArray(tempArray);
//   };

//   const getAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddress(data.addresses);
//         if (data.addresses.length > 0) {
//           setSelectedAddress(data.addresses[0]);
//         }
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getAddress();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (products.length > 0 && cartItems) {
//       getCart();
//     }
//   }, [products, cartItems]);

//   const initiatePaypalPayment = async () => {
//     try {
//       setIsProcessing(true);

//       if (!selectedAddress) {
//         toast.error("Please select an address");
//         setIsProcessing(false);
//         return;
//       }

//       const orderData = {
//         items: cartArray.map((item) => ({
//           product: item._id,
//           quantity: item.quantity,
//         })),
//         address: selectedAddress._id,
//         totalAmount: totalCartAmount() + (totalCartAmount() * 2) / 100,
//       };

//       const { data } = await axios.post(
//         "/api/payment/create-paypal-order",
//         orderData,
//       );

//       if (data.success && data.approvalUrl) {
//         // Redirect to PayPal for payment
//         window.location.href = data.approvalUrl;
//       } else {
//         toast.error("Failed to initiate PayPal payment");
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   const placeOrder = async () => {
//     try {
//       if (!selectedAddress) {
//         return toast.error("Please select an address");
//       }

//       if (paymentOption === "COD") {
//         const { data } = await axios.post("/api/order/cod", {
//           items: cartArray.map((item) => ({
//             product: item._id,
//             quantity: item.quantity,
//           })),
//           address: selectedAddress._id,
//         });
//         if (data.success) {
//           toast.success(data.message);
//           setCartItems({});
          
//           // 🔥 TRIGGER: Order placed event for recommendations
//           window.dispatchEvent(new Event('order-placed'));
          
//           navigate("/my-orders");
//         } else {
//           toast.error(data.message);
//         }
//       } else if (paymentOption === "Online") {
//         await initiatePaypalPayment();
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   // Check for PayPal return URL parameters (success or cancellation)
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const paymentSuccess = urlParams.get("paymentSuccess");
//     const orderId = urlParams.get("orderId");

//     if (paymentSuccess === "true" && orderId) {
//       toast.success("Payment successful! Your order has been placed.");
//       setCartItems({});
      
//       // 🔥 TRIGGER: Order placed event for recommendations
//       window.dispatchEvent(new Event('order-placed'));
      
//       navigate("/my-orders");
//     } else if (paymentSuccess === "false") {
//       toast.error("Payment was cancelled or failed.");
//     }
//   }, []);

//   return products.length > 0 && cartItems ? (
//     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
//       <div className="flex-1 max-w-4xl">
//         <h1 className="text-3xl font-medium mb-6">
//           Shopping Cart{" "}
//           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
//         </h1>

//         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//           <p className="text-left">Product Details</p>
//           <p className="text-center">Subtotal</p>
//           <p className="text-center">Action</p>
//         </div>

//         {cartArray.map((product, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
//           >
//             <div className="flex items-center md:gap-6 gap-3">
//               <div
//                 onClick={() => {
//                   navigate(`/product/${product.category}/${product._id}`);
//                   scrollTo(0, 0);
//                 }}
//                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
//               >
//                 <img
//                   className="max-w-full h-full object-cover"
//                   src={`http://localhost:5000/images/${product.image[0]}`}
//                   alt={product.name}
//                 />
//               </div>
//               <div>
//                 <p className="hidden md:block font-semibold">{product.name}</p>
//                 <div className="font-normal text-gray-500/70">
//                   <p>
//                     Weight: <span>{product.weight || "N/A"}</span>
//                   </p>
//                   <div className="flex items-center">
//                     <p>Qty:</p>
//                     <select
//                       onChange={(e) =>
//                         updateCartItem(product._id, Number(e.target.value))
//                       }
//                       value={cartItems[product._id]}
//                       className="outline-none"
//                     >
//                       {Array(
//                         cartItems[product._id] > 9 ? cartItems[product._id] : 9,
//                       )
//                         .fill("")
//                         .map((_, index) => (
//                           <option key={index} value={index + 1}>
//                             {index + 1}
//                           </option>
//                         ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <p className="text-center">
//               Rs.{product.offerPrice * product.quantity}
//             </p>
//             <button
//               onClick={() => removeFromCart(product._id)}
//               className="cursor-pointer mx-auto"
//             >
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
//                   stroke="#FF532E"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={() => navigate("/products")}
//           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
//         >
//           <svg
//             width="15"
//             height="11"
//             viewBox="0 0 15 11"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
//               stroke="#615fff"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//           Continue Shopping
//         </button>
//       </div>
//       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
//         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
//         <hr className="border-gray-300 my-5" />
//         <div className="mb-6">
//           <p className="text-sm font-medium uppercase">Delivery Address</p>
//           <div className="relative flex justify-between items-start mt-2">
//             <p className="text-gray-500">
//               {selectedAddress
//                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
//                 : "No Address Found"}
//             </p>
//             <button
//               onClick={() => setShowAddress(!showAddress)}
//               className="text-indigo-500 hover:underline cursor-pointer"
//             >
//               Change
//             </button>

//             {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state},{" "}
//                     {address.country}
//                   </p>
//                 ))}
//                 <div
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowAddress(false);
//                     setTimeout(() => {
//                       navigate("/add-address");
//                     }, 50);
//                   }}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
//                 >
//                   + Add New Address
//                 </div>
//               </div>
//             )}
//           </div>

//           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

//           <select
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
//           >
//             <option value="COD">Cash On Delivery</option>
//             <option value="Online">PayPal</option>
//           </select>

//           {paymentOption === "Online" && (
//             <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
//               <p className="text-sm text-blue-700">
//                 You will be redirected to PayPal to complete your payment
//                 securely.
//               </p>
//             </div>
//           )}
//         </div>

//         <hr className="border-gray-300" />

//         <div className="text-gray-500 mt-4 space-y-2">
//           <p className="flex justify-between">
//             <span>Price</span>
//             <span>Rs.{totalCartAmount()}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Shipping Fee</span>
//             <span className="text-green-600">Free</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (2%)</span>
//             <span>Rs.{(totalCartAmount() * 2) / 100}</span>
//           </p>
//           <p className="flex justify-between text-lg font-medium mt-3">
//             <span>Total Amount:</span>
//             <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
//           </p>
//         </div>

//         <button
//           onClick={placeOrder}
//           disabled={isProcessing}
//           className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
//             isProcessing
//               ? "bg-gray-400 text-white cursor-not-allowed"
//               : "bg-indigo-500 text-white hover:bg-indigo-600"
//           }`}
//         >
//           {isProcessing
//             ? "Processing..."
//             : paymentOption === "COD"
//               ? "Place Order"
//               : "Proceed to PayPal"}
//         </button>
//       </div>
//     </div>
//   ) : null;
// };

// export default Cart;











































// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext.jsx";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Cart = () => {
//   const {
//     products,
//     navigate,
//     cartCount,
//     totalCartAmount,
//     cartItems,
//     setCartItems,
//     removeFromCart,
//     updateCartItem,
//     axios,
//     user,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [address, setAddress] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [stockErrors, setStockErrors] = useState({}); // Track stock errors for each product

//   const getCart = () => {
//     let tempArray = [];
//     let errors = {};
    
//     for (const key in cartItems) {
//       const product = products.find((product) => product._id === key);
//       if (product) {
//         product.quantity = cartItems[key];
//         tempArray.push(product);
        
//         // Check if cart quantity exceeds stock
//         if (cartItems[key] > product.stockQuantity) {
//           errors[key] = `Only ${product.stockQuantity} available`;
//         }
//       }
//     }
//     setCartArray(tempArray);
//     setStockErrors(errors);
//   };

//   const getAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddress(data.addresses);
//         if (data.addresses.length > 0) {
//           setSelectedAddress(data.addresses[0]);
//         }
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getAddress();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (products.length > 0 && cartItems) {
//       getCart();
//     }
//   }, [products, cartItems]);

//   // Validate all cart items before placing order
//   const validateCartStock = () => {
//     for (const item of cartArray) {
//       if (item.quantity > item.stockQuantity) {
//         toast.error(`${item.name}: Only ${item.stockQuantity} available in stock!`);
//         return false;
//       }
//     }
//     return true;
//   };

//   const initiatePaypalPayment = async () => {
//     try {
//       setIsProcessing(true);

//       if (!selectedAddress) {
//         toast.error("Please select an address");
//         setIsProcessing(false);
//         return;
//       }

//       // Validate stock before proceeding
//       if (!validateCartStock()) {
//         setIsProcessing(false);
//         return;
//       }

//       const orderData = {
//         items: cartArray.map((item) => ({
//           product: item._id,
//           quantity: item.quantity,
//         })),
//         address: selectedAddress._id,
//         totalAmount: totalCartAmount() + (totalCartAmount() * 2) / 100,
//       };

//       const { data } = await axios.post(
//         "/api/payment/create-paypal-order",
//         orderData,
//       );

//       if (data.success && data.approvalUrl) {
//         window.location.href = data.approvalUrl;
//       } else {
//         toast.error("Failed to initiate PayPal payment");
//         setIsProcessing(false);
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   const placeOrder = async () => {
//     try {
//       if (!selectedAddress) {
//         return toast.error("Please select an address");
//       }

//       // Validate stock before placing order
//       if (!validateCartStock()) {
//         return;
//       }

//       if (paymentOption === "COD") {
//         const { data } = await axios.post("/api/order/cod", {
//           items: cartArray.map((item) => ({
//             product: item._id,
//             quantity: item.quantity,
//           })),
//           address: selectedAddress._id,
//         });
//         if (data.success) {
//           toast.success(data.message);
//           setCartItems({});
          
//           // TRIGGER: Order placed event for recommendations
//           window.dispatchEvent(new Event('order-placed'));
          
//           navigate("/my-orders");
//         } else {
//           toast.error(data.message);
//         }
//       } else if (paymentOption === "Online") {
//         await initiatePaypalPayment();
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   // Check for PayPal return URL parameters (success or cancellation)
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const paymentSuccess = urlParams.get("paymentSuccess");
//     const orderId = urlParams.get("orderId");

//     if (paymentSuccess === "true" && orderId) {
//       toast.success("Payment successful! Your order has been placed.");
//       setCartItems({});
      
//       // TRIGGER: Order placed event for recommendations
//       window.dispatchEvent(new Event('order-placed'));
      
//       navigate("/my-orders");
//     } else if (paymentSuccess === "false") {
//       toast.error("Payment was cancelled or failed.");
//     }
//   }, []);

//   return products.length > 0 && cartItems ? (
//     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
//       <div className="flex-1 max-w-4xl">
//         <h1 className="text-3xl font-medium mb-6">
//           Shopping Cart{" "}
//           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
//         </h1>

//         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//           <p className="text-left">Product Details</p>
//           <p className="text-center">Subtotal</p>
//           <p className="text-center">Action</p>
//         </div>

//         {cartArray.map((product, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
//           >
//             <div className="flex items-center md:gap-6 gap-3">
//               <div
//                 onClick={() => {
//                   navigate(`/product/${product.category}/${product._id}`);
//                   scrollTo(0, 0);
//                 }}
//                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
//               >
//                 <img
//                   className="max-w-full h-full object-cover"
//                   src={`http://localhost:5000/images/${product.image[0]}`}
//                   alt={product.name}
//                 />
//               </div>
//               <div>
//                 <p className="hidden md:block font-semibold">{product.name}</p>
//                 <div className="font-normal text-gray-500/70">
//                   <p>
//                     Weight: <span>{product.weight || "N/A"}</span>
//                   </p>
//                   <div className="flex items-center gap-2">
//                     <p>Qty:</p>
//                     <select
//                       onChange={(e) =>
//                         updateCartItem(product._id, Number(e.target.value))
//                       }
//                       value={cartItems[product._id]}
//                       className="outline-none border rounded px-1"
//                     >
//                       {Array(
//                         Math.min(
//                           product.stockQuantity > 9 ? product.stockQuantity : 9,
//                           10
//                         )
//                       )
//                         .fill("")
//                         .map((_, idx) => (
//                           <option key={idx} value={idx + 1}>
//                             {idx + 1}
//                           </option>
//                         ))}
//                     </select>
//                     {stockErrors[product._id] && (
//                       <span className="text-red-500 text-xs ml-2">
//                         ⚠️ {stockErrors[product._id]}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-xs text-gray-400 mt-1">
//                     Stock: {product.stockQuantity} available
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <p className="text-center">
//               Rs.{product.offerPrice * product.quantity}
//             </p>
//             <button
//               onClick={() => removeFromCart(product._id)}
//               className="cursor-pointer mx-auto"
//             >
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
//                   stroke="#FF532E"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={() => navigate("/products")}
//           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
//         >
//           <svg
//             width="15"
//             height="11"
//             viewBox="0 0 15 11"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
//               stroke="#615fff"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//           Continue Shopping
//         </button>
//       </div>
//       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
//         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
//         <hr className="border-gray-300 my-5" />
//         <div className="mb-6">
//           <p className="text-sm font-medium uppercase">Delivery Address</p>
//           <div className="relative flex justify-between items-start mt-2">
//             <p className="text-gray-500">
//               {selectedAddress
//                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
//                 : "No Address Found"}
//             </p>
//             <button
//               onClick={() => setShowAddress(!showAddress)}
//               className="text-indigo-500 hover:underline cursor-pointer"
//             >
//               Change
//             </button>

//             {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state},{" "}
//                     {address.country}
//                   </p>
//                 ))}
//                 <div
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowAddress(false);
//                     setTimeout(() => {
//                       navigate("/add-address");
//                     }, 50);
//                   }}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
//                 >
//                   + Add New Address
//                 </div>
//               </div>
//             )}
//           </div>

//           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

//           <select
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
//           >
//             <option value="COD">Cash On Delivery</option>
//             <option value="Online">PayPal</option>
//           </select>

//           {paymentOption === "Online" && (
//             <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
//               <p className="text-sm text-blue-700">
//                 You will be redirected to PayPal to complete your payment
//                 securely.
//               </p>
//             </div>
//           )}
//         </div>

//         <hr className="border-gray-300" />

//         <div className="text-gray-500 mt-4 space-y-2">
//           <p className="flex justify-between">
//             <span>Price</span>
//             <span>Rs.{totalCartAmount()}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Shipping Fee</span>
//             <span className="text-green-600">Free</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (2%)</span>
//             <span>Rs.{(totalCartAmount() * 2) / 100}</span>
//           </p>
//           <p className="flex justify-between text-lg font-medium mt-3">
//             <span>Total Amount:</span>
//             <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
//           </p>
//         </div>

//         {/* Show warning if any stock issues exist */}
//         {Object.keys(stockErrors).length > 0 && (
//           <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
//             <p className="text-red-600 text-sm font-medium">
//               ⚠️ Some items have stock issues. Please adjust quantities before ordering.
//             </p>
//           </div>
//         )}

//         <button
//           onClick={placeOrder}
//           disabled={isProcessing || Object.keys(stockErrors).length > 0}
//           className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
//             isProcessing || Object.keys(stockErrors).length > 0
//               ? "bg-gray-400 text-white cursor-not-allowed"
//               : "bg-indigo-500 text-white hover:bg-indigo-600"
//           }`}
//         >
//           {isProcessing
//             ? "Processing..."
//             : Object.keys(stockErrors).length > 0
//             ? "Fix Stock Issues"
//             : paymentOption === "COD"
//             ? "Place Order"
//             : "Proceed to PayPal"}
//         </button>
//       </div>
//     </div>
//   ) : (
//     <div className="flex flex-col items-center justify-center py-16">
//       <p className="text-gray-500 text-lg">Your cart is empty</p>
//       <button
//         onClick={() => navigate("/products")}
//         className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
//       >
//         Continue Shopping
//       </button>
//     </div>
//   );
// };

// export default Cart;


















// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext.jsx";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Cart = () => {
//   const {
//     products,
//     navigate,
//     cartCount,
//     totalCartAmount,
//     cartItems,
//     setCartItems,
//     removeFromCart,
//     updateCartItem,
//     axios,
//     user,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [address, setAddress] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [stockErrors, setStockErrors] = useState({});

//   const getCart = () => {
//     let tempArray = [];
//     let errors = {};
    
//     for (const key in cartItems) {
//       const product = products.find((product) => product._id === key);
//       if (product) {
//         product.quantity = cartItems[key];
//         tempArray.push(product);
        
//         if (cartItems[key] > product.stockQuantity) {
//           errors[key] = `Only ${product.stockQuantity} available`;
//         }
//       }
//     }
//     setCartArray(tempArray);
//     setStockErrors(errors);
//   };

//   const getAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddress(data.addresses);
//         if (data.addresses.length > 0) {
//           setSelectedAddress(data.addresses[0]);
//         }
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getAddress();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (products.length > 0 && cartItems) {
//       getCart();
//     }
//   }, [products, cartItems]);

//   const validateCartStock = () => {
//     for (const item of cartArray) {
//       if (item.quantity > item.stockQuantity) {
//         toast.error(`${item.name}: Only ${item.stockQuantity} available in stock!`);
//         return false;
//       }
//     }
//     return true;
//   };

//   // Temporarily disable PayPal
//   const initiatePaypalPayment = async () => {
//     toast.error("PayPal is currently unavailable. Please use Cash on Delivery.");
//     setIsProcessing(false);
//     return;
//   };

//   const placeOrder = async () => {
//     try {
//       if (!selectedAddress) {
//         return toast.error("Please select an address");
//       }

//       if (!validateCartStock()) {
//         return;
//       }

//       if (paymentOption === "COD") {
//         setIsProcessing(true);
        
//         const { data } = await axios.post("/api/order/cod", {
//           items: cartArray.map((item) => ({
//             product: item._id,
//             quantity: item.quantity,
//           })),
//           address: selectedAddress._id,
//         });
        
//         if (data.success) {
//           toast.success(data.message);
//           setCartItems({});
//           window.dispatchEvent(new Event('order-placed'));
//           navigate("/my-orders");
//         } else {
//           toast.error(data.message);
//         }
//         setIsProcessing(false);
//       } else if (paymentOption === "Online") {
//         await initiatePaypalPayment();
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const paymentSuccess = urlParams.get("paymentSuccess");
//     const orderId = urlParams.get("orderId");

//     if (paymentSuccess === "true" && orderId) {
//       toast.success("Payment successful! Your order has been placed.");
//       setCartItems({});
//       window.dispatchEvent(new Event('order-placed'));
//       navigate("/my-orders");
//     } else if (paymentSuccess === "false") {
//       toast.error("Payment was cancelled or failed.");
//     }
//   }, []);

//   if (Object.keys(cartItems).length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center py-16">
//         <p className="text-gray-500 text-lg">Your cart is empty</p>
//         <button
//           onClick={() => navigate("/products")}
//           className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
//       <div className="flex-1 max-w-4xl">
//         <h1 className="text-3xl font-medium mb-6">
//           Shopping Cart{" "}
//           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
//         </h1>

//         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//           <p className="text-left">Product Details</p>
//           <p className="text-center">Subtotal</p>
//           <p className="text-center">Action</p>
//         </div>

//         {cartArray.map((product, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
//           >
//             <div className="flex items-center md:gap-6 gap-3">
//               <div
//                 onClick={() => {
//                   navigate(`/product/${product.category}/${product._id}`);
//                   scrollTo(0, 0);
//                 }}
//                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
//               >
//                 <img
//                   className="max-w-full h-full object-cover"
//                   src={`http://localhost:5000/images/${product.image[0]}`}
//                   alt={product.name}
//                 />
//               </div>
//               <div>
//                 <p className="hidden md:block font-semibold">{product.name}</p>
//                 <div className="font-normal text-gray-500/70">
//                   <div className="flex items-center gap-2">
//                     <p>Qty:</p>
//                     <select
//                       onChange={(e) =>
//                         updateCartItem(product._id, Number(e.target.value))
//                       }
//                       value={cartItems[product._id]}
//                       className="outline-none border rounded px-1"
//                     >
//                       {Array(Math.min(product.stockQuantity, 10))
//                         .fill("")
//                         .map((_, idx) => (
//                           <option key={idx} value={idx + 1}>
//                             {idx + 1}
//                           </option>
//                         ))}
//                     </select>
//                     {stockErrors[product._id] && (
//                       <span className="text-red-500 text-xs ml-2">
//                         ⚠️ {stockErrors[product._id]}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-xs text-gray-400 mt-1">
//                     Stock: {product.stockQuantity} available
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <p className="text-center">
//               Rs.{product.offerPrice * product.quantity}
//             </p>
//             <button
//               onClick={() => removeFromCart(product._id)}
//               className="cursor-pointer mx-auto"
//             >
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
//                   stroke="#FF532E"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={() => navigate("/products")}
//           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
//         >
//           <svg
//             width="15"
//             height="11"
//             viewBox="0 0 15 11"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
//               stroke="#615fff"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//           Continue Shopping
//         </button>
//       </div>
      
//       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
//         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
//         <hr className="border-gray-300 my-5" />
        
//         <div className="mb-6">
//           <p className="text-sm font-medium uppercase">Delivery Address</p>
//           <div className="relative flex justify-between items-start mt-2">
//             <p className="text-gray-500">
//               {selectedAddress
//                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
//                 : "No Address Found"}
//             </p>
//             <button
//               onClick={() => setShowAddress(!showAddress)}
//               className="text-indigo-500 hover:underline cursor-pointer"
//             >
//               Change
//             </button>

//             {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state}, {address.country}
//                   </p>
//                 ))}
//                 <div
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowAddress(false);
//                     setTimeout(() => {
//                       navigate("/add-address");
//                     }, 50);
//                   }}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
//                 >
//                   + Add New Address
//                 </div>
//               </div>
//             )}
//           </div>

//           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>
          
//           {/* Only COD option available */}
//           <select
//             value={paymentOption}
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
//             disabled
//           >
//             <option value="COD">Cash On Delivery</option>
//           </select>
          
//           <p className="text-xs text-gray-500 mt-2">
//             * PayPal is currently unavailable. Please use Cash on Delivery.
//           </p>
//         </div>

//         <hr className="border-gray-300" />

//         <div className="text-gray-500 mt-4 space-y-2">
//           <p className="flex justify-between">
//             <span>Price</span>
//             <span>Rs.{totalCartAmount()}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Shipping Fee</span>
//             <span className="text-green-600">Free</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (2%)</span>
//             <span>Rs.{(totalCartAmount() * 2) / 100}</span>
//           </p>
//           <p className="flex justify-between text-lg font-medium mt-3">
//             <span>Total Amount:</span>
//             <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
//           </p>
//         </div>

//         {Object.keys(stockErrors).length > 0 && (
//           <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
//             <p className="text-red-600 text-sm font-medium">
//               ⚠️ Some items have stock issues. Please adjust quantities before ordering.
//             </p>
//           </div>
//         )}

//         <button
//           onClick={placeOrder}
//           disabled={isProcessing || Object.keys(stockErrors).length > 0}
//           className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
//             isProcessing || Object.keys(stockErrors).length > 0
//               ? "bg-gray-400 text-white cursor-not-allowed"
//               : "bg-indigo-500 text-white hover:bg-indigo-600"
//           }`}
//         >
//           {isProcessing
//             ? "Placing Order..."
//             : Object.keys(stockErrors).length > 0
//             ? "Fix Stock Issues"
//             : "Place Order"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cart;


























// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext.jsx";
// import axios from "axios";
// import toast from "react-hot-toast";

// const Cart = () => {
//   const {
//     products,
//     navigate,
//     cartCount,
//     totalCartAmount,
//     cartItems,
//     setCartItems,
//     removeFromCart,
//     updateCartItem,
//     axios,
//     user,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [address, setAddress] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [stockErrors, setStockErrors] = useState({});

//   const getCart = () => {
//     let tempArray = [];
//     let errors = {};
    
//     for (const key in cartItems) {
//       const product = products.find((product) => product._id === key);
//       if (product) {
//         product.quantity = cartItems[key];
//         tempArray.push(product);
        
//         if (cartItems[key] > product.stockQuantity) {
//           errors[key] = `Only ${product.stockQuantity} available`;
//         }
//       }
//     }
//     setCartArray(tempArray);
//     setStockErrors(errors);
//   };

//   const getAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddress(data.addresses);
//         if (data.addresses.length > 0) {
//           setSelectedAddress(data.addresses[0]);
//         }
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getAddress();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (products.length > 0 && cartItems) {
//       getCart();
//     }
//   }, [products, cartItems]);

//   const validateCartStock = () => {
//     for (const item of cartArray) {
//       if (item.quantity > item.stockQuantity) {
//         toast.error(`${item.name}: Only ${item.stockQuantity} available in stock!`);
//         return false;
//       }
//     }
//     return true;
//   };

//   const initiateStripePayment = async () => {
//     try {
//       setIsProcessing(true);

//       if (!selectedAddress) {
//         toast.error("Please select an address");
//         setIsProcessing(false);
//         return;
//       }

//       if (!validateCartStock()) {
//         setIsProcessing(false);
//         return;
//       }

//       const orderData = {
//         items: cartArray.map((item) => ({
//           product: item._id,
//           quantity: item.quantity,
//         })),
//         address: selectedAddress._id,
//         totalAmount: totalCartAmount() + (totalCartAmount() * 2) / 100,
//       };

//       const { data } = await axios.post(
//         "/api/payment/create-paypal-order",
//         orderData,
//       );

//       if (data.success && data.url) {
//         window.location.href = data.url;
//       } else {
//         toast.error("Failed to initiate payment");
//         setIsProcessing(false);
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   const placeOrder = async () => {
//     try {
//       if (!selectedAddress) {
//         return toast.error("Please select an address");
//       }

//       if (!validateCartStock()) {
//         return;
//       }

//       if (paymentOption === "COD") {
//         setIsProcessing(true);
        
//         const { data } = await axios.post("/api/order/cod", {
//           items: cartArray.map((item) => ({
//             product: item._id,
//             quantity: item.quantity,
//           })),
//           address: selectedAddress._id,
//         });
        
//         if (data.success) {
//           toast.success(data.message);
//           setCartItems({});
//           window.dispatchEvent(new Event('order-placed'));
//           navigate("/my-orders");
//         } else {
//           toast.error(data.message);
//         }
//         setIsProcessing(false);
//       } else if (paymentOption === "Stripe") {
//         await initiateStripePayment();
//       }
//     } catch (error) {
//       toast.error(error.message);
//       setIsProcessing(false);
//     }
//   };

//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const paymentSuccess = urlParams.get("paymentSuccess");
//     const canceled = urlParams.get("canceled");

//     if (canceled === "true") {
//       toast.error("Payment was cancelled.");
//     } else if (paymentSuccess === "true") {
//       toast.success("Payment successful! Your order has been placed.");
//       setCartItems({});
//       window.dispatchEvent(new Event('order-placed'));
//       navigate("/my-orders");
//     }
//   }, []);

//   if (Object.keys(cartItems).length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center py-16">
//         <p className="text-gray-500 text-lg">Your cart is empty</p>
//         <button
//           onClick={() => navigate("/products")}
//           className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
//       <div className="flex-1 max-w-4xl">
//         <h1 className="text-3xl font-medium mb-6">
//           Shopping Cart{" "}
//           <span className="text-sm text-indigo-500">{cartCount()} Items</span>
//         </h1>

//         <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//           <p className="text-left">Product Details</p>
//           <p className="text-center">Subtotal</p>
//           <p className="text-center">Action</p>
//         </div>

//         {cartArray.map((product, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
//           >
//             <div className="flex items-center md:gap-6 gap-3">
//               <div
//                 onClick={() => {
//                   navigate(`/product/${product.category}/${product._id}`);
//                   scrollTo(0, 0);
//                 }}
//                 className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
//               >
//                 <img
//                   className="max-w-full h-full object-cover"
//                   src={`http://localhost:5000/images/${product.image[0]}`}
//                   alt={product.name}
//                 />
//               </div>
//               <div>
//                 <p className="hidden md:block font-semibold">{product.name}</p>
//                 <div className="font-normal text-gray-500/70">
//                   <div className="flex items-center gap-2">
//                     <p>Qty:</p>
//                     <select
//                       onChange={(e) =>
//                         updateCartItem(product._id, Number(e.target.value))
//                       }
//                       value={cartItems[product._id]}
//                       className="outline-none border rounded px-1"
//                     >
//                       {Array(Math.min(product.stockQuantity, 10))
//                         .fill("")
//                         .map((_, idx) => (
//                           <option key={idx} value={idx + 1}>
//                             {idx + 1}
//                           </option>
//                         ))}
//                     </select>
//                     {stockErrors[product._id] && (
//                       <span className="text-red-500 text-xs ml-2">
//                         ⚠️ {stockErrors[product._id]}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-xs text-gray-400 mt-1">
//                     Stock: {product.stockQuantity} available
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <p className="text-center">
//               Rs.{product.offerPrice * product.quantity}
//             </p>
//             <button
//               onClick={() => removeFromCart(product._id)}
//               className="cursor-pointer mx-auto"
//             >
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
//                   stroke="#FF532E"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={() => navigate("/products")}
//           className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
//         >
//           <svg
//             width="15"
//             height="11"
//             viewBox="0 0 15 11"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
//               stroke="#615fff"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//           Continue Shopping
//         </button>
//       </div>
      
//       <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
//         <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
//         <hr className="border-gray-300 my-5" />
        
//         <div className="mb-6">
//           <p className="text-sm font-medium uppercase">Delivery Address</p>
//           <div className="relative flex justify-between items-start mt-2">
//             <p className="text-gray-500">
//               {selectedAddress
//                 ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
//                 : "No Address Found"}
//             </p>
//             <button
//               onClick={() => setShowAddress(!showAddress)}
//               className="text-indigo-500 hover:underline cursor-pointer"
//             >
//               Change
//             </button>

//             {showAddress && (
//               <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
//                 {address.map((address, index) => (
//                   <p
//                     key={index}
//                     onClick={() => {
//                       setSelectedAddress(address);
//                       setShowAddress(false);
//                     }}
//                     className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {address.street}, {address.city}, {address.state}, {address.country}
//                   </p>
//                 ))}
//                 <div
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowAddress(false);
//                     setTimeout(() => {
//                       navigate("/add-address");
//                     }, 50);
//                   }}
//                   className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
//                 >
//                   + Add New Address
//                 </div>
//               </div>
//             )}
//           </div>

//           <p className="text-sm font-medium uppercase mt-6">Payment Method</p>
          
//           <select
//             value={paymentOption}
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
//           >
//             <option value="COD">Cash On Delivery</option>
//             <option value="Stripe">Credit Card / Debit Card</option>
//           </select>

//           {paymentOption === "Stripe" && (
//             <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
//               <p className="text-sm text-blue-700">
//                 🔒 You will be redirected to Stripe to complete your payment securely.
//                 <br />
//                 <span className="text-xs">We accept all major credit/debit cards.</span>
//               </p>
//             </div>
//           )}
//         </div>

//         <hr className="border-gray-300" />

//         <div className="text-gray-500 mt-4 space-y-2">
//           <p className="flex justify-between">
//             <span>Price</span>
//             <span>Rs.{totalCartAmount()}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Shipping Fee</span>
//             <span className="text-green-600">Free</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (2%)</span>
//             <span>Rs.{(totalCartAmount() * 2) / 100}</span>
//           </p>
//           <p className="flex justify-between text-lg font-medium mt-3">
//             <span>Total Amount:</span>
//             <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
//           </p>
//         </div>

//         {Object.keys(stockErrors).length > 0 && (
//           <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
//             <p className="text-red-600 text-sm font-medium">
//               ⚠️ Some items have stock issues. Please adjust quantities before ordering.
//             </p>
//           </div>
//         )}

//         <button
//           onClick={placeOrder}
//           disabled={isProcessing || Object.keys(stockErrors).length > 0}
//           className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
//             isProcessing || Object.keys(stockErrors).length > 0
//               ? "bg-gray-400 text-white cursor-not-allowed"
//               : "bg-indigo-500 text-white hover:bg-indigo-600"
//           }`}
//         >
//           {isProcessing
//             ? "Processing..."
//             : Object.keys(stockErrors).length > 0
//             ? "Fix Stock Issues"
//             : paymentOption === "COD"
//             ? "Place Order"
//             : "Pay with Stripe"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cart;


















import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import axios from "axios";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    navigate,
    cartCount,
    totalCartAmount,
    cartItems,
    setCartItems,
    removeFromCart,
    updateCartItem,
    axios,
    user,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [address, setAddress] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [isProcessing, setIsProcessing] = useState(false);
  const [stockErrors, setStockErrors] = useState({});

  const getCart = () => {
    let tempArray = [];
    let errors = {};
    
    for (const key in cartItems) {
      const product = products.find((product) => product._id === key);
      if (product) {
        product.quantity = cartItems[key];
        tempArray.push(product);
        
        if (cartItems[key] > product.stockQuantity) {
          errors[key] = `Only ${product.stockQuantity} available`;
        }
      }
    }
    setCartArray(tempArray);
    setStockErrors(errors);
  };

  const getAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddress(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      getAddress();
    }
  }, [user]);

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  const validateCartStock = () => {
    for (const item of cartArray) {
      if (item.quantity > item.stockQuantity) {
        toast.error(`${item.name}: Only ${item.stockQuantity} available in stock!`);
        return false;
      }
    }
    return true;
  };

  const initiateStripePayment = async () => {
    try {
      setIsProcessing(true);

      if (!selectedAddress) {
        toast.error("Please select an address");
        setIsProcessing(false);
        return;
      }

      if (!validateCartStock()) {
        setIsProcessing(false);
        return;
      }

      const orderData = {
        items: cartArray.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
        totalAmount: totalCartAmount() + (totalCartAmount() * 2) / 100,
      };

      const { data } = await axios.post(
        "/api/payment/create-paypal-order",
        orderData,
      );

      if (data.success && data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Failed to initiate payment");
        setIsProcessing(false);
      }
    } catch (error) {
      toast.error(error.message);
      setIsProcessing(false);
    }
  };

  const placeOrder = async () => {
    try {
      if (!selectedAddress) {
        return toast.error("Please select an address");
      }

      if (!validateCartStock()) {
        return;
      }

      if (paymentOption === "COD") {
        setIsProcessing(true);
        
        const { data } = await axios.post("/api/order/cod", {
          items: cartArray.map((item) => ({
            product: item._id,
            quantity: item.quantity,
          })),
          address: selectedAddress._id,
        });
        
        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          window.dispatchEvent(new Event('order-placed'));
          navigate("/my-orders");
        } else {
          toast.error(data.message);
        }
        setIsProcessing(false);
      } else if (paymentOption === "Stripe") {
        await initiateStripePayment();
      }
    } catch (error) {
      toast.error(error.message);
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const paymentSuccess = urlParams.get("paymentSuccess");
    const canceled = urlParams.get("canceled");

    if (canceled === "true") {
      toast.error("Payment was cancelled.");
    } else if (paymentSuccess === "true") {
      toast.success("Payment successful! Your order has been placed.");
      setCartItems({});
      window.dispatchEvent(new Event('order-placed'));
      navigate("/my-orders");
    }
  }, []);

  // Check if cart is empty - moved this before the return statement
  const isCartEmpty = !cartItems || Object.keys(cartItems).length === 0;

  if (isCartEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-gray-500 text-lg">Your cart is empty</p>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart{" "}
          <span className="text-sm text-indigo-500">{cartCount()} Items</span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
          <p className="text-left">Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {cartArray.map((product, index) => (
          <div
            key={index}
            className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
          >
            <div className="flex items-center md:gap-6 gap-3">
              <div
                onClick={() => {
                  navigate(`/product/${product.category}/${product._id}`);
                  scrollTo(0, 0);
                }}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded"
              >
                <img
                  className="max-w-full h-full object-cover"
                  src={`http://localhost:5000/images/${product.image[0]}`}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="hidden md:block font-semibold">{product.name}</p>
                <div className="font-normal text-gray-500/70">
                  <div className="flex items-center gap-2">
                    <p>Qty:</p>
                    <select
                      onChange={(e) =>
                        updateCartItem(product._id, Number(e.target.value))
                      }
                      value={cartItems[product._id]}
                      className="outline-none border rounded px-1"
                    >
                      {Array(Math.min(product.stockQuantity, 10))
                        .fill("")
                        .map((_, idx) => (
                          <option key={idx} value={idx + 1}>
                            {idx + 1}
                          </option>
                        ))}
                    </select>
                    {stockErrors[product._id] && (
                      <span className="text-red-500 text-xs ml-2">
                        ⚠️ {stockErrors[product._id]}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Stock: {product.stockQuantity} available
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center">
              Rs.{product.offerPrice * product.quantity}
            </p>
            <button
              onClick={() => removeFromCart(product._id)}
              className="cursor-pointer mx-auto"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0"
                  stroke="#FF532E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        ))}

        <button
          onClick={() => navigate("/products")}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
        >
          <svg
            width="15"
            height="11"
            viewBox="0 0 15 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1"
              stroke="#615fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Continue Shopping
        </button>
      </div>
      
      <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
        <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
        <hr className="border-gray-300 my-5" />
        
        <div className="mb-6">
          <p className="text-sm font-medium uppercase">Delivery Address</p>
          <div className="relative flex justify-between items-start mt-2">
            <p className="text-gray-500">
              {selectedAddress
                ? `${selectedAddress.street},${selectedAddress.city},${selectedAddress.state},${selectedAddress.country}`
                : "No Address Found"}
            </p>
            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-indigo-500 hover:underline cursor-pointer"
            >
              Change
            </button>

            {showAddress && (
              <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-50">
                {address.map((address, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      setSelectedAddress(address);
                      setShowAddress(false);
                    }}
                    className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {address.street}, {address.city}, {address.state}, {address.country}
                  </p>
                ))}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowAddress(false);
                    setTimeout(() => {
                      navigate("/add-address");
                    }, 50);
                  }}
                  className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t border-gray-200"
                >
                  + Add New Address
                </div>
              </div>
            )}
          </div>

          <p className="text-sm font-medium uppercase mt-6">Payment Method</p>
          
          <select
            value={paymentOption}
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Stripe">Credit Card / Debit Card</option>
          </select>

          {paymentOption === "Stripe" && (
            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
              <p className="text-sm text-blue-700">
                🔒 You will be redirected to Stripe to complete your payment securely.
                <br />
                <span className="text-xs">We accept all major credit/debit cards.</span>
              </p>
            </div>
          )}
        </div>

        <hr className="border-gray-300" />

        <div className="text-gray-500 mt-4 space-y-2">
          <p className="flex justify-between">
            <span>Price</span>
            <span>Rs.{totalCartAmount()}</span>
          </p>
          <p className="flex justify-between">
            <span>Shipping Fee</span>
            <span className="text-green-600">Free</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>
            <span>Rs.{(totalCartAmount() * 2) / 100}</span>
          </p>
          <p className="flex justify-between text-lg font-medium mt-3">
            <span>Total Amount:</span>
            <span>Rs.{totalCartAmount() + (totalCartAmount() * 2) / 100}</span>
          </p>
        </div>

        {Object.keys(stockErrors).length > 0 && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
            <p className="text-red-600 text-sm font-medium">
              ⚠️ Some items have stock issues. Please adjust quantities before ordering.
            </p>
          </div>
        )}

        <button
          onClick={placeOrder}
          disabled={isProcessing || Object.keys(stockErrors).length > 0}
          className={`w-full py-3 mt-6 cursor-pointer font-medium transition ${
            isProcessing || Object.keys(stockErrors).length > 0
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          {isProcessing
            ? "Processing..."
            : Object.keys(stockErrors).length > 0
            ? "Fix Stock Issues"
            : paymentOption === "COD"
            ? "Place Order"
            : "Pay with Stripe"}
        </button>
      </div>
    </div>
  );
};

export default Cart;