import React from "react";
import { ShoppingCart, X, Plus, Minus } from "lucide-react";
import type { CartItem } from "../types";

interface CartSidebarProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (index: number, newQuantity: number) => void;
  onClearCart: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="relative ml-auto w-full max-w-md bg-white shadow-xl flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Shopping Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <ShoppingCart className="mx-auto h-12 w-12 mb-2" />
              Your cart is empty
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div
                key={index}
                className="flex gap-3 p-3 border rounded-lg mb-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-xs text-gray-500">{item.product.brand}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-teal-600 font-medium">
                      SAR {item.product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold text-teal-600">
                SAR {cartTotal.toFixed(2)}
              </span>
            </div>
            <button className="w-full bg-teal-600 text-white py-3 rounded-lg mb-2 hover:bg-teal-700">
              Checkout
            </button>
            <button
              onClick={onClearCart}
              className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
