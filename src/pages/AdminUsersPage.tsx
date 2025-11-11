import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/admin-users.css";

interface User {
    id: number;
    username: string;
    role: string;
}

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const AdminUsersPage = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    const getAuthHeaders = () => {
        const token = localStorage.getItem("access_token");
        return token ? { Authorization: `Bearer ${token}` } : {};
    };

    const loadUsers = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/admin/users`, {
                headers: getAuthHeaders(),
            });
            setUsers(res.data);
        } catch (err) {
            console.error("Failed to load users:", err);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: number) => {
        if (!confirm("Are you sure you want to delete this user?")) return;
        try {
            await axios.delete(`${API_BASE}/admin/users/${id}`, {
                headers: getAuthHeaders(),
            });
            await loadUsers();
        } catch (err: any) {
            if (axios.isAxiosError(err) && err.response) {
                alert(err.response.data.detail || "Failed to delete user");
            } else {
                console.error("Delete failed:", err);
            }
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    return (
        <div className="admin-users-container">
            <h1>👥 Manage Users</h1>

            {loading ? (
                <p>Loading...</p>
            ) : users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <table className="user-table">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>
                                    <span
                                        className={`role-badge ${
                                            user.role === "admin" ? "admin" : "user"
                                        }`}
                                    >
                                        {user.role}
                                    </span>
                            </td>
                            <td>
                                {user.role !== "admin" ? (
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteUser(user.id)}
                                    >
                                        🗑 Delete
                                    </button>
                                ) : (
                                    <span className="disabled-action">Protected</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AdminUsersPage;
