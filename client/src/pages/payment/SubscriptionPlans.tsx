// src/pages/payment/SubscriptionPlans.tsx

import React, { useState } from "react";
import { Card, Badge } from "@/components";
import { Check, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  isPopular: boolean;
  icon: string;
  cta: string;
}

const SubscriptionPlans: React.FC = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly",
  );

  const plans: Plan[] = [
    {
      id: "starter",
      name: "Starter",
      description: "Perfect for individual students",
      monthlyPrice: 299,
      annualPrice: 2990,
      icon: "🎓",
      isPopular: false,
      cta: "Get Started",
      features: [
        "Performance tracking for 1 child",
        "Basic AI guidance (1x per month)",
        "Simple progress reports",
        "Email alerts",
        "Mobile app access",
      ],
    },
    {
      id: "family",
      name: "Family",
      description: "Ideal for multiple children",
      monthlyPrice: 699,
      annualPrice: 6990,
      icon: "👨‍👩‍👧‍👦",
      isPopular: true,
      cta: "Get Started",
      features: [
        "Unlimited children profiles",
        "Advanced AI guidance (weekly)",
        "Comprehensive performance reports",
        "Smart alerts & notifications",
        "Mobile app + web access",
        "Parent-counselor messaging",
        "Session booking",
        "Priority support",
      ],
    },
    {
      id: "school",
      name: "School",
      description: "For schools & institutions",
      monthlyPrice: 4999,
      annualPrice: 49990,
      icon: "🏫",
      isPopular: false,
      cta: "Contact Sales",
      features: [
        "Unlimited students & staff",
        "White-label dashboard",
        "Counselor management system",
        "Advanced analytics & reports",
        "Integration with school systems",
        "Dedicated account manager",
        "Custom AI guidance rules",
        "API access",
        "24/7 priority support",
      ],
    },
  ];

  const handleSelectPlan = (planId: string, price: number) => {
    navigate(`/checkout/${planId}`, {
      state: {
        planId,
        planName: plans.find((p) => p.id === planId)?.name,
        price,
        billingCycle,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600">
            Choose the perfect plan for your learning journey
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-lg border border-gray-300 p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingCycle === "monthly"
                  ? "bg-primary-600 text-white"
                  : "text-gray-700 hover:text-gray-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingCycle === "annual"
                  ? "bg-primary-600 text-white"
                  : "text-gray-700 hover:text-gray-900"
              }`}
            >
              Annual
              <span className="ml-2 text-xs font-bold text-success-600 bg-success-100 px-2 py-1 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => {
            const price =
              billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
            const pricePerMonth =
              billingCycle === "monthly" ? price : Math.floor(price / 12);

            return (
              <div
                key={plan.id}
                className={`relative ${plan.isPopular ? "-mt-8 md:-mt-12" : ""}`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge variant="success" label="Most Popular" />
                  </div>
                )}

                <Card
                  className={`h-full flex flex-col ${
                    plan.isPopular
                      ? "border-2 border-primary-600 shadow-xl"
                      : "border border-gray-200"
                  }`}
                >
                  {/* Plan Header */}
                  <div className="mb-6">
                    <div className="text-4xl mb-2">{plan.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {plan.description}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-baseline mb-2">
                      <span className="text-5xl font-bold text-gray-900">
                        ₹{price}
                      </span>
                      <span className="text-gray-600 ml-2">
                        {billingCycle === "monthly" ? "/month" : "/year"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      ₹{pricePerMonth}/month billed{" "}
                      {billingCycle === "monthly" ? "monthly" : "annually"}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleSelectPlan(plan.id, price)}
                    className={`w-full py-3 rounded-lg font-semibold transition-all mb-6 ${
                      plan.isPopular
                        ? "bg-primary-600 text-white hover:bg-primary-700"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  {/* Features */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-4">
                      What's included:
                    </h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-3">
                          <Check
                            size={20}
                            className="text-success-600 flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-gray-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <Card
          title="❓ Frequently Asked Questions"
          className="max-w-3xl mx-auto"
        >
          <div className="space-y-6">
            <details className="group border-b border-gray-200 pb-4" open>
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900">
                Can I change or cancel my plan anytime?
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-sm text-gray-600">
                Yes! You can upgrade, downgrade, or cancel your subscription at
                any time. Changes take effect on your next billing cycle.
              </p>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900">
                Is there a free trial available?
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-sm text-gray-600">
                Yes, all plans come with a 7-day free trial. No credit card
                required to start.
              </p>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900">
                What payment methods do you accept?
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-sm text-gray-600">
                We accept all major credit cards (Visa, Mastercard, American
                Express), UPI, and net banking through Stripe.
              </p>
            </details>

            <details className="group">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900">
                Can I get a refund?
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-sm text-gray-600">
                We offer a 30-day money-back guarantee if you're not satisfied.
                No questions asked refunds!
              </p>
            </details>
          </div>
        </Card>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            All prices include GST. Need a custom plan?{" "}
            <a
              href="mailto:sales@studentintelligence.com"
              className="text-primary-600 font-semibold hover:underline"
            >
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
