import React from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
    const navigate = useNavigate();

    const orderSummary = [
        { name: "Harry Potter and the Philosopher’s Stone", price: 22.99, quantity: 1 },
        { name: "Life of Pi", price: 19.99, quantity: 2 },
    ];

    const total = orderSummary.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("✅ Thank you for your order!");
        navigate("/");
    };

    return (
        <>
            {/* фоновият слой */}
            <div className="checkout-bg"></div>

            {/* основното съдържание */}
            <section className="checkout-page">
                <h2 className="section-title">Checkout</h2>

                <div className="checkout-summary">
                    <h3>Order Summary</h3>
                    {orderSummary.map((item, i) => (
                        <div className="summary-item" key={i}>
              <span>
                {item.name} × {item.quantity}
              </span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="summary-total">
                        <strong>Total:</strong>
                        <strong>${total.toFixed(2)}</strong>
                    </div>
                </div>

                <form className="checkout-form" onSubmit={handleSubmit}>
                    <h3>Shipping Information</h3>

                    <label>
                        Full Name
                        <input type="text" placeholder="John Doe" required />
                    </label>

                    <label>
                        Address
                        <input type="text" placeholder="123 Main Street" required />
                    </label>

                    <label>
                        City
                        <input type="text" placeholder="Sofia" required />
                    </label>

                    <label>
                        Payment Method
                        <select required>
                            <option value="">Select method</option>
                            <option>Credit Card</option>
                            <option>PayPal</option>
                            <option>Cash on Delivery</option>
                        </select>
                    </label>

                    <button type="submit" className="btn-checkout">
                        Complete Order
                    </button>
                </form>
            </section>
        </>
    );
};

export default CheckoutPage;
