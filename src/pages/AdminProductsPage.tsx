import { useEffect, useState } from "react";
import { listCategories } from "../api/categories";
import {
    listPublicProducts,
    addProduct,
    updateProduct,
    deleteProduct,
} from "../api/products";
import type { Product, Category } from "../api/types";
import "../styles/admin-products.css";

const AdminProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [formData, setFormData] = useState<FormData | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await listPublicProducts();
            setProducts(data);
        } catch (err) {
            console.error("Failed to load products:", err);
        }
    };

    const loadCategories = async () => {
        try {
            const data = await listCategories();
            setCategories(data);
        } catch (err) {
            console.error("Failed to load categories:", err);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData) return;
        setLoading(true);
        try {
            if (editingId) {
                const payload: any = Object.fromEntries(formData.entries());
                await updateProduct(editingId, payload);
            } else {
                await addProduct(formData);
            }
            await loadProducts();
            resetForm();
        } catch (err) {
            console.error("Failed to save product:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const fd = formData || new FormData();
        fd.set("image", file);
        setFormData(fd);
        setPreview(URL.createObjectURL(file));
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        const fd = formData || new FormData();
        fd.set(name, value);
        setFormData(fd);
    };

    const handleEdit = (product: Product) => {
        setEditingId(product.id);
        const fd = new FormData();
        fd.set("name", product.name);
        fd.set("description", product.description || "");
        fd.set("price", product.price.toString());
        fd.set("stock", product.stock.toString());
        fd.set("type", product.type);
        if (product.category_id) fd.set("category_id", product.category_id.toString());
        setFormData(fd);
        setPreview(
            product.image_url ? `http://127.0.0.1:8000${product.image_url}` : null
        );
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this product?")) return;
        await deleteProduct(id);
        loadProducts();
    };

    const resetForm = () => {
        setFormData(null);
        setPreview(null);
        setEditingId(null);
    };

    return (
        <div className="admin-products-container">
            <h1>📦 Manage Products</h1>

            <form className="product-form" onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" onChange={handleInputChange} required />
                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleInputChange}
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    step="0.01"
                    onChange={handleInputChange}
                    required
                />
                <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    onChange={handleInputChange}
                    required
                />
                <select name="type" onChange={handleInputChange}>
                    <option value="book">Book</option>
                    <option value="accessory">Accessory</option>
                    <option value="general">General</option>
                </select>
                <select name="category_id" onChange={handleInputChange}>
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>

                <input type="file" accept="image/*" onChange={handleFileChange} />

                {preview && (
                    <img src={preview} alt="Preview" className="preview-img" />
                )}

                <button type="submit" disabled={loading}>
                    {editingId ? "Update Product" : "Add Product"}
                </button>
                {editingId && (
                    <button
                        type="button"
                        onClick={resetForm}
                        className="cancel-btn"
                    >
                        Cancel
                    </button>
                )}
            </form>

            <hr className="divider" />

            <div className="product-list">
                {products.map((p) => (
                    <div key={p.id} className="product-card">
                        <img
                            src={
                                p.image_url
                                    ? `http://127.0.0.1:8000${p.image_url}`
                                    : "https://via.placeholder.com/150"
                            }
                            alt={p.name}
                        />
                        <div className="info">
                            <h3>{p.name}</h3>
                            <p>${p.price.toFixed(2)}</p>
                            <p className="type">{p.type}</p>
                            <small>
                                {p.category?.name || "Uncategorized"}
                            </small>
                        </div>
                        <div className="actions">
                            <button onClick={() => handleEdit(p)}>✏️ Edit</button>
                            <button
                                className="delete"
                                onClick={() => handleDelete(p.id)}
                            >
                                🗑 Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminProductsPage;
