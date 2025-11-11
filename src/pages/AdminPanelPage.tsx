import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/admin.css";
import { listPublicProducts } from "../api/products";
import { listCategories } from "../api/categories";
import { getUserFromToken } from "../api/auth";

const AdminPanelPage = () => {
    const [productCount, setProductCount] = useState<number>(0);
    const [categoryCount, setCategoryCount] = useState<number>(0);
    const [username, setUsername] = useState<string>("");

    useEffect(() => {
        (async () => {
            try {
                const products = await listPublicProducts();
                setProductCount(products.length);

                const categories = await listCategories();
                setCategoryCount(categories.length);

                const user = getUserFromToken();
                setUsername(user?.username || "Admin");
            } catch (err) {
                console.error("Failed to load admin stats:", err);
            }
        })();
    }, []);

    return (
        <div className="admin-container">
            <header className="admin-header">
                <h1>👑 Admin Panel</h1>
                <p>Welcome back, <strong>{username}</strong>!</p>
            </header>

            <section className="admin-cards">
                <Link to="/admin/users" className="admin-card">
                    <h2>👥 Users</h2>
                    <p>Manage users and roles</p>
                </Link>

                <Link to="/admin/products" className="admin-card">
                    <h2>📦 Products</h2>
                    <p>{productCount} total products</p>
                </Link>

                <Link to="/admin/categories" className="admin-card">
                    <h2>🏷️ Categories</h2>
                    <p>{categoryCount} categories</p>
                </Link>

                <Link to="/admin/orders" className="admin-card">
                    <h2>🧾 Orders</h2>
                    <p>View customer purchases</p>
                </Link>
            </section>
        </div>
    );
};

export default AdminPanelPage;
