import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/details.css";
import { getProductById } from "../api/products";
import { addToCart } from "../api/cart";
import type { Product } from "../api/types";

const BookDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const data = await getProductById(Number(id));
                setProduct(data);
            } catch {
                setError("Failed to load product details.");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    const handleAddToCart = async () => {
        if (!product) return;
        setAdding(true);
        try {
            await addToCart(product.id, 1);
            alert(`✅ "${product.name}" added to cart.`);
        } catch (err: any) {
            console.error(err);
            if (err.message.includes("401")) {
                alert("You must be logged in to add items to your cart.");
            } else {
                alert("Failed to add item to cart.");
            }
        } finally {
            setAdding(false);
        }
    };

    if (loading)
        return (
            <div className="details-container">
                <h2>Loading...</h2>
            </div>
        );

    if (error || !product)
        return (
            <div className="details-container">
                <h2>{error || "Product not found"}</h2>
            </div>
        );

    return (
        <div className="details-container">
            <div className="details-card">
                <img
                    src={
                        product.image_url
                            ? product.image_url.startsWith("/")
                                ? `http://127.0.0.1:8000${product.image_url}`
                                : product.image_url
                            : undefined
                    }
                    alt={product.name}
                    className="details-img"
                />

                <div className="details-info">
                    <h1>{product.name}</h1>
                    <p className="price">${product.price.toFixed(2)}</p>

                    {product.category ? (
                        <p className="category">
                            Category: <strong>{product.category.name}</strong>
                        </p>
                    ) : (
                        <p className="category">Category: Uncategorized</p>
                    )}

                    <p className="desc">{product.description || "No description available."}</p>

                    <button
                        className="add-cart-btn"
                        onClick={handleAddToCart}
                        disabled={adding}
                    >
                        {adding ? "Adding..." : "🛒 Add to Cart"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookDetailsPage;
