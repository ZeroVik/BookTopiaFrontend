import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import "./styles/main.css";
import MissionPage from "./pages/MissionPage.tsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import AiChat from "./components/AiChat.tsx";
import AdminPanelPage from "./pages/AdminPanelPage.tsx";
import AdminProductsPage from "./pages/AdminProductsPage.tsx";
import AdminCategoriesPage from "./pages/AdminCategoriesPage.tsx";
import AdminUsersPage from "./pages/AdminUsersPage.tsx";
import { AuthProvider } from "./context/AuthContext";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>


            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/mission" element={<MissionPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="/admin" element={<AdminPanelPage />} />
                    <Route path="/admin/products" element={<AdminProductsPage />} />
                    <Route path="/admin/categories" element={<AdminCategoriesPage />} />
                    <Route path="/admin/users" element={<AdminUsersPage />} />
                </Routes>
                <AiChat />
            </main>
            <Footer />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
