// src/pages/payment/PaymentSuccess.tsx

import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components";
import { CheckCircle, Download, Mail, Home } from "lucide-react";

interface SuccessState {
  planName: string;
  amount: number;
}

const PaymentSuccess: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const successState = (location.state || {}) as SuccessState;

  useEffect(() => {
    // In production, you might want to:
    // 1. Fetch subscription details from backend
    // 2. Send confirmation email
    // 3. Log analytics event
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-success-50 to-green-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <CheckCircle size={80} className="text-success-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          <p className="text-xl text-gray-600">
            Welcome to the Student Intelligence System
          </p>
        </div>

        {/* Confirmation Card */}
        <Card className="mb-6">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {successState.planName || "Family"} Plan Activated
            </h3>
            <p className="text-gray-600 mb-4">
              Your subscription is now active and you have full access to all
              features.
            </p>
          </div>

          <div className="p-4 bg-success-50 rounded-lg mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700 font-medium">Amount Charged</span>
              <span className="text-2xl font-bold text-success-600">
                ₹{successState.amount || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">Transaction ID</span>
              <span className="text-gray-900 font-mono">
                TXN-2024-{Math.floor(Math.random() * 1000000)}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-3">
              Your Subscription Includes:
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Unlimited performance tracking</li>
              <li>✓ AI-powered guidance recommendations</li>
              <li>✓ Comprehensive progress reports</li>
              <li>✓ Priority email & chat support</li>
              <li>✓ Counselor session booking</li>
              <li>✓ Access to all features</li>
            </ul>
          </div>

          {/* Next Steps */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-semibold text-gray-900 mb-4">Next Steps:</h4>

            <div className="space-y-3">
              <div className="flex gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    Download Your Receipt
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Check your email for payment receipt and invoice
                  </p>
                </div>
                <button className="ml-auto px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium flex items-center gap-2">
                  <Download size={16} />
                  Download
                </button>
              </div>

              <div className="flex gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Verify Your Email</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Check your inbox and confirm your subscription
                  </p>
                </div>
                <button className="ml-auto px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors text-sm font-medium flex items-center gap-2">
                  <Mail size={16} />
                  Resend
                </button>
              </div>

              <div className="flex gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Get Started</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Log in to your dashboard and start exploring features
                  </p>
                </div>
                <button
                  onClick={() => navigate("/school")}
                  className="ml-auto px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium flex items-center gap-2"
                >
                  <Home size={16} />
                  Go to Dashboard
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Contact Support */}
        <Card className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Need Help?</h3>
          <p className="text-gray-600 mb-4">
            Our support team is available 24/7 to help you with any questions or
            issues.
          </p>
          <div className="flex gap-3">
            <a
              href="mailto:support@studentintelligence.com"
              className="flex-1 px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium text-center"
            >
              Email Support
            </a>
            <a
              href="tel:+919876543210"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium text-center"
            >
              Call Us
            </a>
          </div>
        </Card>

        {/* FAQ */}
        <Card title="❓ Frequently Asked Questions">
          <div className="space-y-4">
            <details className="border-b border-gray-200 pb-3" open>
              <summary className="font-semibold text-gray-900 cursor-pointer">
                When will my subscription start?
              </summary>
              <p className="mt-2 text-sm text-gray-600">
                Your subscription is active immediately after payment
                confirmation. You have full access to all features right away.
              </p>
            </details>

            <details className="border-b border-gray-200 pb-3">
              <summary className="font-semibold text-gray-900 cursor-pointer">
                Can I change my plan?
              </summary>
              <p className="mt-2 text-sm text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes
                will be reflected in your next billing cycle.
              </p>
            </details>

            <details className="border-b border-gray-200 pb-3">
              <summary className="font-semibold text-gray-900 cursor-pointer">
                Is there an auto-renewal?
              </summary>
              <p className="mt-2 text-sm text-gray-600">
                Yes, your subscription will automatically renew on the due date.
                You'll receive a reminder email 7 days before.
              </p>
            </details>

            <details>
              <summary className="font-semibold text-gray-900 cursor-pointer">
                How do I cancel my subscription?
              </summary>
              <p className="mt-2 text-sm text-gray-600">
                You can cancel anytime from your Account Settings. Your access
                will continue until the end of the billing period.
              </p>
            </details>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PaymentSuccess;
