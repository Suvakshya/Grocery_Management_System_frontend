// import { useEffect } from "react";
// import { useAppContext } from "../context/AppContext";
// import { useSearchParams } from "react-router-dom";
// import toast from "react-hot-toast";

// const PaymentSuccess = () => {
//   const [searchParams] = useSearchParams();
//   const { navigate } = useAppContext();

//   useEffect(() => {
//     const paymentId = searchParams.get('paymentId');
//     const payerId = searchParams.get('PayerID');
//     const token = searchParams.get('token');

//     if (paymentId && payerId) {
//       toast.success("Payment successful! Your order has been placed.");
//       // Redirect to orders page after a short delay
//       setTimeout(() => {
//         navigate("/my-orders");
//       }, 2000);
//     } else {
//       toast.error("Payment verification failed.");
//       navigate("/cart");
//     }
//   }, [searchParams, navigate]);

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="text-center">
//         <h1 className="text-2xl font-bold text-green-600">Payment Successful!</h1>
//         <p className="text-gray-600 mt-2">Redirecting to your orders...</p>
//       </div>
//     </div>
//   );
// };

// export default PaymentSuccess;





// import { useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { useAppContext } from "../context/AppContext";
// import toast from "react-hot-toast";

// const PaymentSuccess = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { setCartItems, axios } = useAppContext();
//   const sessionId = searchParams.get("session_id");
//   const orderId = searchParams.get("orderId");

//   useEffect(() => {
//     const verifyPayment = async () => {
//       try {
//         if (sessionId && orderId) {
//           const { data } = await axios.post("/api/payment/capture-paypal-payment", {
//             sessionId: sessionId
//           });
          
//           if (data.success) {
//             toast.success("Payment successful! Your order has been placed.");
//             setCartItems({});
//             window.dispatchEvent(new Event('order-placed'));
//             navigate("/my-orders");
//           } else {
//             toast.error("Payment verification failed");
//             navigate("/cart");
//           }
//         } else {
//           navigate("/cart");
//         }
//       } catch (error) {
//         console.error("Payment verification error:", error);
//         toast.error("Failed to verify payment");
//         navigate("/cart");
//       }
//     };

//     verifyPayment();
//   }, [sessionId, orderId]);

//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <div className="text-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
//         <p className="mt-4 text-gray-600">Verifying your payment...</p>
//       </div>
//     </div>
//   );
// };

// export default PaymentSuccess;













import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setCartItems, axios } = useAppContext();
  const sessionId = searchParams.get("session_id");
  const orderId = searchParams.get("orderId");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (!sessionId || !orderId) {
          toast.error("Missing payment info");
          navigate("/cart");
          return;
        }

        const { data } = await axios.post("/api/payment/capture-paypal-payment", {
          sessionId
        });

        if (data.success) {
          toast.success("Payment successful! Your order has been placed.");
          setCartItems({});
          window.dispatchEvent(new Event("order-placed"));
          navigate("/my-orders");
        } else {
          toast.error(data.message || "Payment verification failed");
          navigate("/cart");
        }
      } catch (error) {
        // This will now show you the actual backend error message
        const message = error.response?.data?.message || "Failed to verify payment";
        console.error("Payment verification error:", error.response?.data || error.message);
        toast.error(message);
        navigate("/cart");
      }
    };

    verifyPayment();
  }, [sessionId, orderId]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Verifying your payment...</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;