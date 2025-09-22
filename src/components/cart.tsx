// components/cart.tsx
"use client";

import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

export default function Cart() {
  const {
    cart,
    totalItems,
    totalPrice,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

  return (
    <div className="border p-4 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Your Cart ({totalItems})</h2>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.name} className="flex items-center space-x-4">
              <Image
                src={item.image.thumbnail}
                alt={item.name}
                width={50}
                height={50}
                className="rounded-md"
              />
              <div className="flex-grow">
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-500 text-sm">
                  ${item.price.toFixed(2)} x {item.quantity}
                </p>
                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateQuantity(item.name, item.quantity - 1)}
                >
                  -
                </Button>
                <span>{item.quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateQuantity(item.name, item.quantity + 1)}
                >
                  +
                </Button>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeFromCart(item.name)}
              >
                Remove
              </Button>
            </div>
          ))}
          <div className="flex justify-between items-center mt-4">
            <p className="text-lg font-semibold">Order Total:</p>
            <p className="text-2xl font-bold">${totalPrice.toFixed(2)}</p>
          </div>
          <Button
            className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-md"
            onClick={() => setIsOrderConfirmed(true)}
          >
            Confirm Order
          </Button>
        </div>
      )}

      <Dialog open={isOrderConfirmed} onOpenChange={setIsOrderConfirmed}>
        <DialogContent className="sm:max-w-[425px] bg-white p-6 shadow-lg rounded-lg">
          <DialogHeader>
            <DialogTitle>Order Confirmed</DialogTitle>
            <DialogDescription>
              Your order has been placed successfully.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {cart.map((item) => (
              <div key={item.name} className="flex items-center space-x-4">
                <Image
                  src={item.image.thumbnail}
                  alt={item.name}
                  width={50}
                  height={50}
                  className="rounded-md"
                />
                <div className="flex-grow">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray-500 text-sm">x{item.quantity}</p>
                </div>
                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
            <div className="flex justify-between items-center mt-4">
              <p className="text-lg font-semibold">Order Total:</p>
              <p className="text-2xl font-bold">${totalPrice.toFixed(2)}</p>
            </div>
          </div>
          <DialogFooter>
            <Button
              className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-md"
              onClick={() => {
                clearCart();
                setIsOrderConfirmed(false);
              }}
            >
              Start New Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
