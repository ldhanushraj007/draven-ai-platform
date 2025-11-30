'use client';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();

  if (cart.length === 0) {
    return (
      <section id="cart" className="py-20 relative overflow-hidden min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-6">
              <span className="text-gradient">SHOPPING</span> CART
            </h2>
            <div className="glass-morphism rounded-3xl p-12 max-w-md mx-auto">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-2xl font-bold font-orbitron mb-4 text-white">Your cart is empty</h3>
              <p className="text-gray-400 mb-6 font-rajdhani">Add some amazing AI products to get started!</p>
              <a 
                href="#pricing"
                className="bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white px-6 py-3 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300 inline-block"
              >
                BROWSE PLANS
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cart" className="py-20 relative overflow-hidden min-h-screen">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl lg:text-6xl font-bold font-orbitron mb-12 text-center">
          <span className="text-gradient">SHOPPING</span> CART
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="glass-morphism rounded-2xl p-6 border border-gray-800 hover:border-[#8b5cf6] transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#00f3ff] to-[#8b5cf6] rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">AI</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-orbitron text-white">{item.name}</h3>
                      <p className="text-[#00f3ff] font-rajdhani">${item.price}/{item.period || 'month'}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-white hover:bg-gray-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-white font-rajdhani min-w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-white hover:bg-gray-600 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-white font-bold font-rajdhani">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 transition-colors p-2"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="glass-morphism rounded-2xl p-6 border border-[#8b5cf6] h-fit">
            <h3 className="text-2xl font-bold font-orbitron mb-6 text-gradient">ORDER SUMMARY</h3>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <span className="text-gray-300 font-rajdhani">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="text-white font-rajdhani">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-700 pt-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-rajdhani">Subtotal</span>
                <span className="text-white font-rajdhani">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-rajdhani">Tax</span>
                <span className="text-white font-rajdhani">${(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span className="text-white font-bold font-rajdhani">Total</span>
                <span className="text-[#00f3ff] font-bold font-orbitron">
                  ${(cartTotal * 1.1).toFixed(2)}
                </span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white py-4 rounded-xl font-bold font-rajdhani hover:scale-105 transition-transform duration-300 neon-glow">
              🚀 PROCEED TO CHECKOUT
            </button>

            <p className="text-gray-400 text-sm text-center mt-4 font-rajdhani">
              Secure checkout • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}