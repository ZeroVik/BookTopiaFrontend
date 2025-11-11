import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { getUserFromToken, isLoggedIn, isAdmin } from "../api/auth";

interface AuthContextType {
    loggedIn: boolean;
    user: { id: number; sub: string; role: string } | null;
    isAdmin: boolean;
    login: (token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [loggedIn, setLoggedIn] = useState(isLoggedIn());
    const [user, setUser] = useState(getUserFromToken());
    const [admin, setAdmin] = useState(isAdmin());

    useEffect(() => {
        if (loggedIn) {
            setUser(getUserFromToken());
            setAdmin(isAdmin());
        } else {
            setUser(null);
            setAdmin(false);
        }
    }, [loggedIn]);

    const login = (token: string) => {
        localStorage.setItem("token", token);
        setLoggedIn(true);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ loggedIn, user, isAdmin: admin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};
