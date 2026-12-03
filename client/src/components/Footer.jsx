import {
    Box,
    Container,
    Typography,
    Stack,
    Divider,
    Button
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Footer = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const homePath = !user
        ? "/"
        : user.role === "admin"
        ? "/admin-dashboard"
        : "/home";

    const links = user?.role === "admin"
        ? [
            { name: "Dashboard", path: "/admin-dashboard" },
            { name: "Services", path: "/admin-services" },
            { name: "Bookings", path: "/admin-bookings" },
            { name: "Users", path: "/admin-users" }
        ]
        : [
            { name: "Home", path: homePath },
            { name: "Services", path: "/services" },
            ...(user
                ? [
                    { name: "My Bookings", path: "/my-bookings" },
                    { name: "Profile", path: "/profile" }
                ]
                : [
                    { name: "Login", path: "/login" },
                    { name: "Register", path: "/register" }
                ])
        ];

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "#0F172A",
                color: "white",
                mt: "auto",
                pt: 6,
                pb: 3
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "2fr 1fr 1fr"
                        },
                        gap: 5
                    }}
                >
                    <Box>
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{ mb: 2 }}
                        >
                            <CalendarMonthIcon
                                sx={{
                                    fontSize: 35,
                                    color: "#60A5FA"
                                }}
                            />

                            <Typography
                                variant="h5"
                                fontWeight={800}
                            >
                                Smart
                                <Box
                                    component="span"
                                    sx={{ color: "#60A5FA" }}
                                >
                                    Booking
                                </Box>
                            </Typography>
                        </Stack>

                        <Typography
                            sx={{
                                color: "#94A3B8",
                                lineHeight: 1.8,
                                maxWidth: 350
                            }}
                        >
                            A smart and simple appointment booking
                            system. Discover services and manage
                            your appointments anytime, anywhere.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Quick Links
                        </Typography>

                        <Stack alignItems="flex-start" spacing={1}>
                            {links.map((link) => (
                                <Button
                                    key={link.path}
                                    onClick={() => navigate(link.path)}
                                    sx={{
                                        color: "#94A3B8",
                                        p: 0,
                                        "&:hover": {
                                            color: "white"
                                        }
                                    }}
                                >
                                    {link.name}
                                </Button>
                            ))}
                        </Stack>
                    </Box>

                    <Box>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Contact Us
                        </Typography>

                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{ color: "#94A3B8" }}
                        >
                            <EmailOutlinedIcon />

                            <Typography
                                variant="body2"
                                sx={{ overflowWrap: "anywhere" }}
                            >
                                eyas@smartbooking.com
                            </Typography>
                        </Stack>
                    </Box>
                </Box>

                <Divider
                    sx={{
                        my: 4,
                        borderColor: "#334155"
                    }}
                />

                <Typography
                    variant="body2"
                    textAlign="center"
                    sx={{ color: "#94A3B8" }}
                >
                    آ© {new Date().getFullYear()} SmartBooking.
                    All rights reserved.
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;
