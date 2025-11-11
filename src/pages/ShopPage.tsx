import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { listPublicProducts } from "../api/products";
import { listCategories } from "../api/categories";
import type { Product, Category } from "../api/types";
import "../styles/shop.css";

const ShopPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Load categories + products initially
    useEffect(() => {
        (async () => {
            try {
                const [cats, prods] = await Promise.all([
                    listCategories(),
                    listPublicProducts(),
                ]);
                setCategories(cats);
                setProducts(prods);
            } catch (err) {
                console.error("Failed to load products:", err);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Apply "type" query param (e.g., /shop?type=Book)
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const typeParam = params.get("type");
        if (typeParam) setSelectedType(typeParam);
        else setSelectedType(null);
    }, [location.search]);

    // Fetch products when category changes
    const handleCategory = async (id: number | null) => {
        setSelectedCategory(id);
        try {
            const data = await listPublicProducts(id ?? undefined);
            setProducts(data);
        } catch (err) {
            console.error("Failed to filter products:", err);
        } finally {
            setDropdownOpen(false);
        }
    };

    // Handle type filter (client-side)
    const handleType = (type: string | null) => {
        setSelectedType(type);
    };

    // Filter products by selected type
    const filteredProducts = products.filter((p) =>
        selectedType ? p.type.toLowerCase() === selectedType.toLowerCase() : true
    );

    if (loading)
        return (
            <div className="shop-container center">
                <h2>Loading products...</h2>
            </div>
        );

    return (
        <div className="shop-container">
            {/* Sidebar (Desktop) */}
            <aside className="shop-sidebar">
                <h3>Categories</h3>
                <ul>
                    <li
                        className={!selectedCategory ? "active" : ""}
                        onClick={() => handleCategory(null)}
                    >
                        All
                    </li>
                    {categories.map((cat) => (
                        <li
                            key={cat.id}
                            className={selectedCategory === cat.id ? "active" : ""}
                            onClick={() => handleCategory(cat.id)}
                        >
                            {cat.name}
                        </li>
                    ))}
                </ul>

                <h3 style={{ marginTop: "20px" }}>Product Type</h3>
                <ul>
                    <li
                        className={!selectedType ? "active" : ""}
                        onClick={() => handleType(null)}
                    >
                        All
                    </li>
                    <li
                        className={selectedType === "Book" ? "active" : ""}
                        onClick={() => handleType("Book")}
                    >
                        Books
                    </li>
                    <li
                        className={selectedType === "Accessory" ? "active" : ""}
                        onClick={() => handleType("Accessory")}
                    >
                        Accessories
                    </li>
                    <li
                        className={selectedType === "Other" ? "active" : ""}
                        onClick={() => handleType("Other")}
                    >
                        Other
                    </li>
                </ul>
            </aside>

            {/* Mobile Category Dropdown */}
            <div className="mobile-filter">
                <button onClick={() => setDropdownOpen((v) => !v)}>
                    {selectedCategory
                        ? categories.find((c) => c.id === selectedCategory)?.name
                        : "All Categories"}{" "}
                    ▼
                </button>
                {dropdownOpen && (
                    <div className="dropdown-menu">
                        <div onClick={() => handleCategory(null)}>All</div>
                        {categories.map((cat) => (
                            <div key={cat.id} onClick={() => handleCategory(cat.id)}>
                                {cat.name}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Product Grid */}
            <main className="shop-products">
                {filteredProducts.length === 0 ? (
                    <p>No products found.</p>
                ) : (
                    filteredProducts.map((p) => (
                        <div
                            key={p.id}
                            className="product-card"
                            onClick={() => navigate(`/products/${p.id}`)}
                        >
                            <img
                                src={
                                    p.image_url?.startsWith("/")
                                        ? `http://127.0.0.1:8000${p.image_url}`
                                        : p.image_url || "https://via.placeholder.com/200"
                                }
                                alt={p.name}
                            />
                            <h4>{p.name}</h4>
                            <p>${p.price.toFixed(2)}</p>
                            {p.category && (
                                <span className="product-category">{p.category.name}</span>
                            )}
                            <div className="product-type">
                                {p.type || "General"}
                            </div>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
};

export default ShopPage;
