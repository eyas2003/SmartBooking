import { Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminServices from "./pages/AdminServices";
import AdminBookings from "./pages/AdminBookings";
import AdminUsers from "./pages/AdminUsers";

const App = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    const homePath = user
        ? user.role === "admin"
            ? "/admin-dashboard"
            : "/home"
        : "/";

    return (
        <Routes>
            <Route element={<MainLayout />}>

                <Route
                    path="/"
                    element={
                        user
                            ? <Navigate to={homePath} replace />
                            : <Landing />
                    }
                />

                <Route
                    path="/login"
                    element={
                        user
                            ? <Navigate to={homePath} replace />
                            : <Login />
                    }
                />

                <Route
                    path="/register"
                    element={
                        user
                            ? <Navigate to={homePath} replace />
                            : <Register />
                    }
                />

                <Route
                    path="/services"
                    element={<Services />}
                />

                <Route
                    path="/home"
                    element={
                        <ProtectedRoute role="user">
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/booking/:id"
                    element={
                        <ProtectedRoute role="user">
                            <Booking />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-bookings"
                    element={
                        <ProtectedRoute role="user">
                            <MyBookings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-services"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminServices />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-bookings"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminBookings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-users"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminUsers />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to={homePath} replace />}
                />

            </Route>
        </Routes>
    );
};

export default App;
