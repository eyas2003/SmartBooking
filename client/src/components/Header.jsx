import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Container,
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Divider
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAuth } from "../context/AuthContext";

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [open, setOpen] = useState(false);

    const guestLinks = [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Login", path: "/login" },
        { name: "Register", path: "/register" }
    ];

    const userLinks = [
        { name: "Home", path: "/home" },
        { name: "Services", path: "/services" },
        { name: "My Bookings", path: "/my-bookings" },
        { name: "Profile", path: "/profile" }
    ];

    const adminLinks = [
        { name: "Dashboard", path: "/admin-dashboard" },
        { name: "Services", path: "/admin-services" },
        { name: "Bookings", path: "/admin-bookings" },
        { name: "Users", path: "/admin-users" }
    ];

    const links = !user
        ? guestLinks
        : user.role === "admin"
        ? adminLinks
        : userLinks;

    const handleNavigate = (path) => {
        navigate(path);
        setOpen(false);
    };

    const handleLogout = () => {
        logout();
        setOpen(false);
        navigate("/login");
    };

    const handleHome = () => {
        if (!user) {
            navigate("/");
        } else if (user.role === "admin") {
            navigate("/admin-dashboard");
        } else {
            navigate("/home");
        }
    };

    return (
        <AppBar
            position="sticky"
            sx={{
                bgcolor: "white",
                color: "text.primary",
                borderBottom: "1px solid #E2E8F0"
            }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ minHeight: 75 }}>
                    <Box
                        onClick={handleHome}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            cursor: "pointer",
                            flexGrow: 1
                        }}
                    >
                        <CalendarMonthIcon
                            color="primary"
                            sx={{ fontSize: 35 }}
                        />

                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 800 }}
                        >
                            Smart
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Booking
                            </Box>
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: { xs: "none", md: "flex" },
                            alignItems: "center",
                            gap: 1
                        }}
                    >
                        {links.map((link) => (
                            <Button
                                key={link.path}
                                onClick={() => handleNavigate(link.path)}
                                variant={
                                    location.pathname === link.path ||
                                    link.name === "Register"
                                        ? "contained"
                                        : "text"
                                }
                            >
                                {link.name}
                            </Button>
                        ))}

                        {user && (
                            <Button
                                color="error"
                                startIcon={<LogoutIcon />}
                                onClick={handleLogout}
                            >
                                Logout
                            </Button>
                        )}
                    </Box>

                    <IconButton
                        aria-label="Open navigation menu"
                        onClick={() => setOpen(true)}
                        sx={{
                            display: { xs: "flex", md: "none" }
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </Container>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
            >
                <Box sx={{ width: 260, p: 2 }}>
                    <Typography
                        variant="h6"
                        color="primary"
                        sx={{ fontWeight: 800, mb: 2 }}
                    >
                        SmartBooking
                    </Typography>

                    <Divider />

                    <List>
                        {links.map((link) => (
                            <ListItemButton
                                key={link.path}
                                selected={
                                    location.pathname === link.path
                                }
                                onClick={() => handleNavigate(link.path)}
                                sx={{ borderRadius: 2, mb: 1 }}
                            >
                                <ListItemText primary={link.name} />
                            </ListItemButton>
                        ))}

                        {user && (
                            <ListItemButton
                                onClick={handleLogout}
                                sx={{ color: "error.main" }}
                            >
                                <LogoutIcon sx={{ mr: 2 }} />
                                <ListItemText primary="Logout" />
                            </ListItemButton>
                        )}
                    </List>
                </Box>
            </Drawer>
        </AppBar>
    );
};

export default Header;

