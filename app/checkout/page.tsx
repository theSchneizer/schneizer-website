import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="display text-7xl">CHECKOUT</h1>
      <p className="mt-4 text-sm leading-6 text-chalk/70">
        No card fields on this page yet. Your email plus the bag becomes an order in HQ. Connect
        Stripe when you are ready to take money live.
      </p>
      <div className="mt-8">
        <CheckoutForm />
      </div>
    </div>
  );
}
