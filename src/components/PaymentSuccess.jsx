import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { navigate } = useAppContext();

  useEffect(() => {
    const paymentId = searchParams.get('paymentId');
    const payerId = searchParams.get('PayerID');
    const token = searchParams.get('token');

    if (paymentId && payerId) {
      toast.success("Payment successful! Your order has been placed.");
      // Redirect to orders page after a short delay
      setTimeout(() => {
        navigate("/my-orders");
      }, 2000);
    } else {
      toast.error("Payment verification failed.");
      navigate("/cart");
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-green-600">Payment Successful!</h1>
        <p className="text-gray-600 mt-2">Redirecting to your orders...</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;