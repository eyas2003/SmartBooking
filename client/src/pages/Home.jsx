import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    Stack,
    Chip,
    CircularProgress,
    Alert
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const Home = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [services, setServices] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const servicesRes = await API.get("/services");
                const bookingsRes = await API.get("/bookings/my-bookings");

                setServices(
                    servicesRes.data.services.filter(
                        (service) => service.isActive
                    )
                );

                setBookings(bookingsRes.data.bookings);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const pendingBookings = bookings.filter(
        (booking) => booking.status === "pending"
    ).length;

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === "confirmed"
    ).length;

    const stats = [
        {
            title: "Available Services",
            value: services.length,
            icon: <MedicalServicesOutlinedIcon />,
            color: "#2563EB",
            background: "#EFF6FF"
        },
        {
            title: "Total Bookings",
            value: bookings.length,
            icon: <CalendarMonthIcon />,
            color: "#7C3AED",
            background: "#F5F3FF"
        },
        {
            title: "Pending Bookings",
            value: pendingBookings,
            icon: <AccessTimeIcon />,
            color: "#D97706",
            background: "#FFFBEB"
        },
        {
            title: "Confirmed Bookings",
            value: confirmedBookings,
            icon: <EventAvailableIcon />,
            color: "#16A34A",
            background: "#F0FDF4"
        }
    ];

    const statusColors = {
        pending: "warning",
        confirmed: "success",
        cancelled: "default",
        rejected: "error"
    };

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box
                sx={{
                    background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                    color: "white",
                    borderRadius: 4,
                    p: { xs: 3, md: 5 },
                    mb: 5
                }}
            >
                <Typography variant="h4" sx={{ mb: 2 }}>
                    Welcome, {user?.name}!
                </Typography>

                <Typography sx={{ mb: 3, color: "#DBEAFE" }}>
                    Manage your appointments and discover available
                    services with SmartBooking.
                </Typography>

                <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => navigate("/services")}
                    sx={{
                        bgcolor: "white",
                        color: "primary.main",
                        "&:hover": {
                            bgcolor: "#E2E8F0"
                        }
                    }}
                >
                    Book an Appointment
                </Button>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 4 }}>
                    {error}
                </Alert>
            )}

            {!error && (
                <>
                    <Typography variant="h5" sx={{ mb: 3 }}>
                        Your Overview
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, 1fr)",
                                lg: "repeat(4, 1fr)"
                            },
                            gap: 3,
                            mb: 5
                        }}
                    >
                        {stats.map((stat) => (
                            <Card key={stat.title}>
                                <CardContent>
                                    <Box
                                        sx={{
                                            width: 55,
                                            height: 55,
                                            borderRadius: 3,
                                            bgcolor: stat.background,
                                            color: stat.color,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            mb: 2,
                                            "& svg": {
                                                fontSize: 30
                                            }
                                        }}
                                    >
                                        {stat.icon}
                                    </Box>

                                    <Typography
                                        color="text.secondary"
                                        sx={{ mb: 1 }}
                                    >
                                        {stat.title}
                                    </Typography>

                                    <Typography variant="h4">
                                        {stat.value}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", sm: "center" }}
                        spacing={2}
                        sx={{ mb: 3 }}
                    >
                        <Typography variant="h5">
                            Recent Bookings
                        </Typography>

                        <Button
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => navigate("/my-bookings")}
                        >
                            View All Bookings
                        </Button>
                    </Stack>

                    {bookings.length === 0 ? (
                        <Card sx={{ p: 5, textAlign: "center" }}>
                            <CalendarMonthIcon
                                color="primary"
                                sx={{ fontSize: 65, mb: 2 }}
                            />

                            <Typography variant="h6" sx={{ mb: 1 }}>
                                No Bookings Yet
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                Book your first appointment today.
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={() => navigate("/services")}
                            >
                                Explore Services
                            </Button>
                        </Card>
                    ) : (
                        <Stack spacing={2}>
                            {bookings.slice(0, 3).map((booking) => (
                                <Card key={booking._id}>
                                    <CardContent>
                                        <Stack
                                            direction={{
                                                xs: "column",
                                                sm: "row"
                                            }}
                                            justifyContent="space-between"
                                            alignItems={{
                                                xs: "flex-start",
                                                sm: "center"
                                            }}
                                            spacing={2}
                                        >
                                            <Box>
                                                <Typography variant="h6">
                                                    {booking.service?.name ||
                                                        "Unavailable Service"}
                                                </Typography>

                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    {booking.date.slice(0, 10)}
                                                    {" | "}
                                                    {booking.time}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Duration: {booking.duration} min
                                                </Typography>
                                            </Box>

                                            <Chip
                                                label={booking.status}
                                                color={
                                                    statusColors[booking.status] ||
                                                    "default"
                                                }
                                            />
                                        </Stack>
                                    </CardContent>
                                </Card>
                            ))}
                        </Stack>
                    )}
                </>
            )}
        </Container>
    );
};

export default Home;
