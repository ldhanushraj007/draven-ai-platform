'use client';
import { useState } from 'react';

const features = [
  {
    id: 1,
    title: "Neural Automation",
    description: "Advanced neural networks that learn and adapt to your workflow patterns in real-time with 99.9% accuracy. Self-optimizing algorithms that improve over time.",
    icon: "🧠",
    color: "from-[#00f5d4] to-cyan-500",
    specs: ["Real-time learning", "99.9% accuracy", "Adaptive algorithms", "Self-optimizing"],
    details: [
      "Deep learning neural networks",
      "Real-time pattern recognition",
      "Automated workflow optimization",
      "Predictive task completion"
    ]
  },
  {
    id: 2,
    title: "Quantum Processing",
    description: "Leverage quantum-inspired algorithms for unprecedented processing speed and computational efficiency. Handle complex computations in milliseconds.",
    icon: "⚡",
    color: "from-[#60a5fa] to-purple-500",
    specs: ["Quantum algorithms", "Lightning speed", "Parallel processing", "Quantum encryption"],
    details: [
      "Quantum circuit simulations",
      "Parallel computation engine",
      "Advanced encryption standards",
      "Real-time data processing"
    ]
  },
  {
    id: 3,
    title: "Predictive Analytics",
    description: "AI-driven insights that anticipate market trends and optimize your operations proactively. Make data-driven decisions with confidence.",
    icon: "🔮",
    color: "from-[#f472b6] to-pink-500",
    specs: ["Market prediction", "Trend analysis", "Proactive optimization", "Risk assessment"],
    details: [
      "Machine learning forecasting",
      "Real-time market analysis",
      "Risk assessment algorithms",
      "Predictive maintenance"
    ]
  },
  {
    id: 4,
    title: "Auto-Scaling Infrastructure",
    description: "Infinitely scalable infrastructure that grows with your business needs automatically. Never worry about performance limitations again.",
    icon: "🚀",
    color: "from-[#00f5d4] to-green-500",
    specs: ["Infinite scaling", "Auto-optimization", "Zero downtime", "Global CDN"],
    details: [
      "Cloud-native architecture",
      "Automatic load balancing",
      "Global content delivery",
      "Real-time monitoring"
    ]
  },
  {
    id: 5,
    title: "Security Suite",
    description: "Enterprise-grade security with advanced threat detection and prevention. Your data is protected with military-grade encryption.",
    icon: "🛡️",
    color: "from-[#f59e0b] to-yellow-500",
    specs: ["Military encryption", "Threat detection", "Access control", "Audit logs"],
    details: [
      "End-to-end encryption",
      "Real-time threat monitoring",
      "Multi-factor authentication",
      "Compliance reporting"
    ]
  },
  {
    id: 6,
    title: "API Ecosystem",
    description: "Comprehensive API ecosystem with extensive documentation and SDKs. Integrate seamlessly with your existing tools and workflows.",
    icon: "🔗",
    color: "from-[#8b5cf6] to-indigo-500",
    specs: ["RESTful APIs", "WebSocket support", "SDK libraries", "Webhooks"],
    details: [
      "Comprehensive documentation",
      "Multiple SDK languages",
      "Webhook integrations",
      "Real-time data streams"
    ]
  }
];

export default function Features() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent"></div>
        <div className="absolute top-1/3 right-0 w-64 h-64 bg-[#00f3ff] rounded-full filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-1/3 left-0 w-48 h-48 bg-[#ec4899] rounded-full filter blur-3xl opacity-10"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-6">
            <span className="text-gradient">CUTTING-EDGE</span> FEATURES
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-rajdhani">
            Powered by quantum computing and advanced AI algorithms, our platform delivers 
            unprecedented performance and intelligence for modern enterprises
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`group relative p-6 rounded-3xl transition-all duration-500 transform ${
                hoveredCard === feature.id ? 'scale-105' : 'scale-100'
              } ${
                expandedCard === feature.id 
                  ? 'glass-morphism border-2 border-[#8b5cf6]/50 neon-glow h-auto' 
                  : 'glass-morphism border border-gray-800 h-96'
              }`}
              onMouseEnter={() => setHoveredCard(feature.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setExpandedCard(expandedCard === feature.id ? null : feature.id)}
              style={{
                transform: hoveredCard === feature.id ? 'perspective(1000px) rotateY(5deg) rotateX(5deg)' : 'none',
                cursor: 'pointer'
              }}
            >
              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold font-orbitron mb-3 text-gradient">
                {feature.title}
              </h3>
              <p className={`text-gray-300 leading-relaxed font-rajdhani ${
                expandedCard === feature.id ? 'block' : 'line-clamp-3'
              }`}>
                {feature.description}
              </p>
              
              {/* Specs */}
              <div className="flex flex-wrap gap-2 my-4">
                {feature.specs.map((spec, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[#8b5cf6]/20 text-[#00f3ff] rounded-full text-sm font-medium font-rajdhani">
                    {spec}
                  </span>
                ))}
              </div>

              {/* Expanded Details */}
              {expandedCard === feature.id && (
                <div className="mt-4 space-y-2">
                  <h4 className="text-[#00f3ff] font-bold font-rajdhani">Detailed Features:</h4>
                  <ul className="space-y-1">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="text-gray-300 text-sm font-rajdhani flex items-center">
                        <span className="w-2 h-2 bg-[#00f3ff] rounded-full mr-2"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Expand/Collapse Indicator */}
              <div className="absolute bottom-4 right-4 text-[#00f3ff]">
                {expandedCard === feature.id ? '▲' : '▼'}
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`}></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="glass-morphism rounded-3xl p-8 max-w-4xl mx-auto border border-[#8b5cf6]/30">
            <h3 className="text-3xl font-bold font-orbitron mb-4 text-gradient">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-300 mb-6 font-rajdhani">
              Join thousands of enterprises already using DRAVEN AI to automate their workflows and drive innovation.
            </p>
            <button className="bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white px-8 py-4 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300">
              🚀 START YOUR JOURNEY
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}