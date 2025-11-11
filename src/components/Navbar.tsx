import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const navigate = useNavigate();

    const { loggedIn, isAdmin, logout } = useAuth();

    const handleLogout = () => {
        logout();
        setProfileOpen(false);
        navigate("/login");
    };

    return (
        <nav className="navbar">
            {/* --- Left logo --- */}
            <div className="navbar-left">
                <Link to="/" className="navbar-logo">
                    <span>📚</span> Booktopia
                </Link>
            </div>

            {/* --- Hamburger (mobile) --- */}
            <button
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    width={26}
                    height={26}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            {/* --- Center links --- */}
            <div className={`navbar-center ${menuOpen ? "open" : ""}`}>
                <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                    Home
                </Link>

                <Link to="/shop" className="nav-link" onClick={() => setMenuOpen(false)}>
                    All Products
                </Link>

                <Link
                    to="/shop?type=Book"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                >
                    Books
                </Link>

                <Link
                    to="/shop?type=Accessory"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                >
                    Accessories
                </Link>

                {isAdmin && (
                    <Link
                        to="/admin"
                        className="nav-link admin-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        Admin Panel
                    </Link>
                )}
            </div>

            {/* --- Right: Cart + Profile --- */}
            <div className="navbar-right">
                <Link to="/cart" className="icon-btn">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.8"
                        stroke="currentColor"
                        width="24"
                        height="24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 2.25h1.386a.75.75 0 01.728.568L5.25 6.75m0 0h15.75l-1.5 8.25H6.75m-1.5-8.25L3.364 3.682A.75.75 0 002.64 3H2.25m4.5 15a.75.75 0 100 1.5.75.75 0 000-1.5zm12 0a.75.75 0 100 1.5.75.75 0 000-1.5z"
                        />
                    </svg>
                </Link>

                <div className="profile-wrapper">
                    <button
                        className="icon-btn"
                        onClick={() => setProfileOpen((prev) => !prev)}
                        aria-label="Profile menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            width="24"
                            height="24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a8.25 8.25 0 0115 0"
                            />
                        </svg>
                    </button>

                    {profileOpen && (
                        <div className="profile-dropdown">
                            {loggedIn ? (
                                <>
                                    <button className="profile-btn logout" onClick={handleLogout}>
                                        Logout
                                    </button>
                                    <Link
                                        to="/profile"
                                        className="profile-link"
                                        onClick={() => setProfileOpen(false)}
                                    >
                                        Profile
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <button
                                        className="profile-btn"
                                        onClick={() => {
                                            navigate("/login");
                                            setProfileOpen(false);
                                        }}
                                    >
                                        Login
                                    </button>
                                    <p className="register-hint">
                                        Don’t have an account?{" "}
                                        <span
                                            className="register-link"
                                            onClick={() => {
                                                navigate("/register");
                                                setProfileOpen(false);
                                            }}
                                        >
                      Register
                    </span>
                                    </p>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
