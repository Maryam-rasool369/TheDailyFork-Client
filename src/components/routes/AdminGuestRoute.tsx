import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const AdminGuestRoute = () => {
    const { token, user } = useAuthStore();

    if (token && user?.roleId === 2) {
        return <Navigate to="/admin" replace />;
    }

    return <Outlet />;
};

export default AdminGuestRoute;
