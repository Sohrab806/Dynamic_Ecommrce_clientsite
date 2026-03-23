
import { useEffect, useState, createContext } from "react";

export const authContext = createContext();

export default function UserContext({ children }) {
    const [user, setUser]       = useState(null);
    const [loading, setLoading] = useState(true);
    // ✅ no navigate — ProtectedRoute handles redirect when user is null

    /* ─── check token expiry ─── */
    const isTokenExpired = () => {
        const token = localStorage.getItem('token');
        if (!token) return true;
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp * 1000 < Date.now();
        } catch {
            return true;
        }
    };

    /* ─── clear auth state — no navigate needed ─── */
    const clearAuth = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        // ✅ just set user to null
        // ProtectedRoute sees null → automatically redirects to /login
    };

    /* ─── runs on every page load / refresh ─── */
    const loadUser = () => {
        const stored = localStorage.getItem('user');
        const token  = localStorage.getItem('token');

        if (stored && token) {
            if (isTokenExpired()) {
                clearAuth(); // ← clears state, ProtectedRoute handles redirect
            } else {
                setUser(JSON.parse(stored));
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        loadUser();
    }, []);

    /* ─── interval check every 60 seconds while app is open ─── */
    useEffect(() => {
        const interval = setInterval(() => {
            if (isTokenExpired()) clearAuth();
        }, 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <authContext.Provider value={{ user, setUser, loading }}>
            {children}
        </authContext.Provider>
    );
}