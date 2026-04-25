// src/pages/payment/Checkout.tsx

import React, { useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { Card, Alert, LoadingSpinner } from "@/components";
import { Lock, ArrowLeft } from "lucide-react";

interface CheckoutState {
  planId: string;
  planName: string;
  price: number;
  billingCycle: "monthly" | "annual";
}

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { planId } = useParams();

  const checkoutState = (location.state || {}) as CheckoutState;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    cardNumber: "4242 4242 4242 4242",
    expiryDate: "12/25",
    cvv: "123",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields");
      return;
    }

    setIsProcessing(true);
    setPaymentStatus("processing");

    // Simulate payment processing
    setTimeout(() => {
      // In production, this would call your backend API:
      // POST /api/payment/create-checkout-session
      // const response = await apiClient.createCheckoutSession({
      //   planId,
      //   billingCycle,
      //   customerInfo: formData,
      // });
      // Redirect to Stripe Checkout: window.location.href = response.sessionUrl

      // For demo, just simulate success
      setPaymentStatus("success");
      setIsProcessing(false);

      // Redirect to success page after 2 seconds
      setTimeout(() => {
        navigate("/payment/success", {
          state: {
            planName: checkoutState.planName,
            amount: checkoutState.price,
          },
        });
      }, 2000);
    }, 2000);
  };

  if (!checkoutState.planId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center px-4">
        <Card className="max-w-md">
          <div className="text-center">
            <p className="text-gray-600 mb-4">No plan selected.</p>
            <button
              onClick={() => navigate("/pricing")}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Back to Pricing
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate("/pricing")}
          className="mb-6 flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Pricing
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Order Summary */}
          <Card className="md:col-span-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </h3>

            <div className="space-y-3 pb-4 border-b border-gray-200 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-700">
                  {checkoutState.planName} Plan
                </span>
                <span className="font-semibold text-gray-900">
                  ₹{checkoutState.price}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Billing Cycle</span>
                <span className="capitalize">{checkoutState.billingCycle}</span>
              </div>
            </div>

            {/* Discount */}
            <div className="p-3 bg-success-50 rounded-lg mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-success-900 font-medium">
                  Discount (GST Included)
                </span>
                <span className="text-sm font-semibold text-success-900">
                  -₹0
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="p-3 bg-primary-50 rounded-lg mb-4">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-gray-900">Total Amount</span>
                <span className="text-3xl font-bold text-primary-600">
                  ₹{checkoutState.price}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                All prices inclusive of GST
              </p>
            </div>

            {/* Security */}
            <div className="flex items-center gap-2 text-xs text-gray-600 p-3 bg-gray-50 rounded-lg">
              <Lock size={16} className="text-primary-600 flex-shrink-0" />
              <span>Your payment is secure & encrypted</span>
            </div>
          </Card>

          {/* Checkout Form */}
          <Card className="md:col-span-2">
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              Payment Details
            </h3>

            {paymentStatus === "success" && (
              <Alert variant="success" title="Payment Successful!">
                Your subscription is being activated. Redirecting...
              </Alert>
            )}

            {paymentStatus === "error" && (
              <Alert variant="danger" title="Payment Failed">
                Please try again or contact support.
              </Alert>
            )}

            <form onSubmit={handlePayment} className="space-y-4">
              {/* Personal Details */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Personal Details
                </h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name *"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    required
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Billing Address
                </h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    name="address"
                    placeholder="Address Line 1"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />

                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                    <input
                      type="text"
                      name="pincode"
                      placeholder="Pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              </div>

              {/* Card Details */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Card Details
                </h4>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-3">
                  <p className="text-xs text-blue-900">
                    <strong>Test Card:</strong> {formData.cardNumber} |{" "}
                    {formData.expiryDate} | {formData.cvv}
                  </p>
                </div>
                <div className="space-y-3">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      disabled
                      className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      disabled
                      className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* T&C & Payment Button */}
              <div className="pt-4 space-y-4 border-t border-gray-200">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded mt-1"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the{" "}
                    <a href="#" className="text-primary-600 hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-primary-600 hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isProcessing || paymentStatus === "success"}
                  className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <LoadingSpinner size="sm" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock size={18} />
                      Pay ₹{checkoutState.price}
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-600 text-center">
                  Your card will be charged ₹{checkoutState.price}{" "}
                  <span className="font-medium">
                    {checkoutState.billingCycle === "monthly"
                      ? "monthly"
                      : "annually"}
                  </span>
                </p>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
