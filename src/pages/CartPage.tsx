import { useEffect, useState } from "react";
import {
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart,
} from "../api/cart";
import type { CartItem } from "../api/types";
import "../styles/cart.css";

const CartPage = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Load cart on mount
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const data = await getCart();
                setCart(data);
            } catch (err) {
                console.error("Failed to load cart:", err);
                setError("Failed to load cart.");
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Update quantity
    const handleUpdate = async (itemId: number, quantity: number) => {
        try {
            const updated = await updateCartItem(itemId, quantity);
            setCart((prev) =>
                prev.map((item) => (item.id === itemId ? updated : item))
            );
        } catch (err) {
            console.error("Failed to update quantity:", err);
            alert("Failed to update quantity.");
        }
    };

    // Remove one item
    const handleRemove = async (itemId: number) => {
        try {
            await removeCartItem(itemId);
            setCart((prev) => prev.filter((item) => item.id !== itemId));
        } catch (err) {
            console.error("Failed to remove item:", err);
            alert("Failed to remove item.");
        }
    };

    // Clear all items
    const handleClear = async () => {
        try {
            await clearCart();
            setCart([]);
        } catch (err) {
            console.error("Failed to clear cart:", err);
            alert("Failed to clear cart.");
        }
    };

    const total = cart.reduce((sum, item) => sum + item.total_price, 0);

    // Render states
    if (loading) return <h2 className="text-center mt-5">Loading cart...</h2>;
    if (error)
        return (
            <h2 className="text-center mt-5" style={{ color: "red" }}>
                {error}
            </h2>
        );
    if (cart.length === 0)
        return <h2 className="text-center mt-5">Your cart is empty.</h2>;

    // Main cart UI
    return (
        <div className="cart-container">
            <h1>Your Cart</h1>

            {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                    <img
                        src={
                            item.product.image_url
                                ? (item.product.image_url.startsWith("/")
                                    ? `http://127.0.0.1:8000${item.product.image_url}`
                                    : item.product.image_url)
                                : undefined
                        }
                        alt={item.product.name}
                        className="cart-img"
                    />


                    <div className="cart-info">
                        <h3>{item.product.name}</h3>
                        <p className="price">${item.product.price.toFixed(2)}</p>

                        <div className="quantity">
                            <label htmlFor={`qty-${item.id}`}>Qty:</label>
                            <input
                                id={`qty-${item.id}`}
                                type="number"
                                min={1}
                                value={item.quantity}
                                onChange={(e) =>
                                    handleUpdate(item.id, parseInt(e.target.value))
                                }
                            />
                        </div>

                        <p className="subtotal">
                            Subtotal: ${item.total_price.toFixed(2)}
                        </p>

                        <button className="remove-btn" onClick={() => handleRemove(item.id)}>
                            Remove
                        </button>
                    </div>
                </div>
            ))}

            <div className="cart-footer">
                <h2>Total: ${total.toFixed(2)}</h2>
                <button className="clear-btn" onClick={handleClear}>
                    Clear Cart
                </button>
            </div>
        </div>
    );
};

export default CartPage;
