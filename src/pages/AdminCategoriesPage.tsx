import { useEffect, useState } from "react";
import { listCategories, createCategory, updateCategory, deleteCategory } from "../api/categories";
import type { Category } from "../api/types";
import "../styles/admin-categories.css";

const AdminCategoriesPage = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await listCategories();
            setCategories(data);
        } catch (err) {
            console.error("Failed to load categories:", err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return alert("Name is required.");
        setLoading(true);

        try {
            if (editingId) {
                await updateCategory(editingId, { name, description });
            } else {
                await createCategory({ name, description });
            }
            setName("");
            setDescription("");
            setEditingId(null);
            await loadCategories();
        } catch (err) {
            console.error("Failed to save category:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (cat: Category) => {
        setEditingId(cat.id);
        setName(cat.name);
        setDescription(cat.description || "");
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this category?")) return;
        try {
            await deleteCategory(id);
            await loadCategories();
        } catch (err) {
            console.error("Failed to delete category:", err);
        }
    };

    return (
        <div className="admin-categories-container">
            <h1>🏷️ Manage Categories</h1>

            <form className="category-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Category name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit" disabled={loading}>
                    {editingId ? "Update" : "Add"}
                </button>
                {editingId && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => {
                            setEditingId(null);
                            setName("");
                            setDescription("");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <hr className="divider" />

            <div className="category-list">
                {categories.map((cat) => (
                    <div key={cat.id} className="category-card">
                        <div className="info">
                            <h3>{cat.name}</h3>
                            <p>{cat.description || "No description"}</p>
                        </div>
                        <div className="actions">
                            <button onClick={() => handleEdit(cat)}>✏️ Edit</button>
                            <button
                                className="delete"
                                onClick={() => handleDelete(cat.id)}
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

export default AdminCategoriesPage;
