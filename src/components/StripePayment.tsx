// Nouveau fichier : src/components/StripePayment.tsx
import {loadStripe} from "@stripe/stripe-js";
import {Elements, CardElement, useStripe, useElements} from "@stripe/react-stripe-js";
import { useState } from "react";

const stripePromise = loadStripe("pk_test_..."); // Mets ta clé publique Stripe test ici

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    const card = elements.getElement(CardElement);
    const {error, paymentMethod} = await stripe.createPaymentMethod({
      type: "card",
      card,
    });
    if (error) setError(error.message || "Erreur");
    else alert("Paiement simulé ! (sandbox)");
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit" disabled={!stripe}>Payer</button>
      {error && <div style={{color:"red"}}>{error}</div>}
    </form>
  );
};

const StripePayment = () => (
  <Elements stripe={stripePromise}>
    <CheckoutForm />
  </Elements>
);

export default StripePayment;