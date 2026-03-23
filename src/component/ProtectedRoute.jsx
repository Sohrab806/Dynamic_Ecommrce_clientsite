import { useContext } from "react";
import { authContext } from "./UserContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
    const { user, loading } = useContext(authContext);

    if(role && user.role !== "vendor") {
        return <Navigate to="/" replace />;
    }

    // Wait until loading finishes
    if (loading) {
        return <div>Loading...</div>; // or spinner
    }

    //  If no user after loading → redirect
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    //  If user exists → show page
    return children;
}