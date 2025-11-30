'use client';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

const plans = [
  {
    id: 1,
    name: "STARTER",
    price: 29,
    period: "month",
    description: "Perfect for small teams and startups",
    features: [
      "Up to 5 team members",
      "10GB storage",
      "Basic automation",
      "Email support",
      "API access",
      "Basic analytics"
    ],
    popular: false,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    name: "PRO",
    price: 79,
    period: "month",
    description: "Most popular for growing businesses",
    features: [
      "Up to 20 team members",
      "100GB storage",
      "Advanced automation",
      "Priority support",
      "Full API access",
      "Advanced analytics",
      "Custom workflows",
      "White-label options"
    ],
    popular: true,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    name: "ENTERPRISE",
    price: 199,
    period: "month",
    description: "For large organizations with complex needs",
    features: [
      "Unlimited team members",
      "1TB storage",
      "AI-powered automation",
      "24/7 dedicated support",
      "Custom integrations",
      "Real-time analytics",
      "SLA guarantee",
      "On-premise deployment",
      "Custom AI training",
      "Security audit"
    ],
    popular: false,
    color: "from-orange-500 to-red-500"
  }
];

export default function Pricing() {
  const { addToCart } = useApp();
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const handleAddToCart = (plan) => {
    addToCart({
      id: `plan-${plan.id}`,
      name: `${plan.name} Plan`,
      price: plan.price,
      type: 'plan',
      period: billingPeriod
    });
  };

  return (
    <section id="pricing" className="py-20 relative overflow-hidden min-h-screen">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500 rounded-full filter blur-3xl opacity-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-6">
            <span className="text-gradient">FLEXIBLE</span> PRICING
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-rajdhani">
            Choose the perfect plan for your business. All plans include our core AI features with scalable options.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <span className={`font-rajdhani ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 bg-gray-700 rounded-full transition-colors duration-300 focus:outline-none"
            >
              <div className={`absolute top-1 w-6 h-6 bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] rounded-full transition-transform duration-300 ${
                billingPeriod === 'monthly' ? 'left-1' : 'left-9'
              }`}></div>
            </button>
            <span className={`font-rajdhani ${billingPeriod === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
              Yearly <span className="text-green-400 text-sm">(Save 20%)</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl transition-all duration-500 transform hover:scale-105 ${
                plan.popular 
                  ? 'glass-morphism border-2 border-[#8b5cf6] neon-glow' 
                  : 'glass-morphism border border-gray-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white px-6 py-2 rounded-full text-sm font-bold font-rajdhani">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold font-orbitron text-gradient mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-white font-orbitron">${plan.price}</span>
                    <span className="text-gray-400 ml-2 font-rajdhani">/{plan.period}</span>
                  </div>
                  <p className="text-gray-400 font-rajdhani">{plan.description}</p>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300 font-rajdhani">
                      <span className="w-2 h-2 bg-[#00f3ff] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handleAddToCart(plan)}
                  className={`w-full py-4 rounded-xl font-bold font-rajdhani transition-all duration-300 hover:scale-105 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white hover:neon-glow'
                      : 'glass-morphism text-white border border-[#8b5cf6] hover:border-[#00f3ff]'
                  }`}
                >
                  {plan.popular ? '🚀 GET STARTED' : 'SELECT PLAN'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Contact */}
        <div className="text-center mt-16">
          <div className="glass-morphism rounded-3xl p-8 max-w-2xl mx-auto border border-[#8b5cf6]/30">
            <h3 className="text-2xl font-bold font-orbitron mb-4 text-gradient">
              NEED CUSTOM ENTERPRISE SOLUTION?
            </h3>
            <p className="text-gray-300 mb-6 font-rajdhani">
              Contact our sales team for custom pricing, dedicated support, and tailored solutions for your enterprise needs.
            </p>
            <button className="bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white px-8 py-4 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300">
              📞 CONTACT SALES
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}