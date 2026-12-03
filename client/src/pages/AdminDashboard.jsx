import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    Stack,
    Chip,
    CircularProgress,
    Alert,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";

import PeopleOutlineIcon from "@mui/icons-material/People";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [users, setUsers] = useState([]);
    const [services, setServices] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, servicesRes, bookingsRes] =
                    await Promise.all([
                        API.get("/users"),
                        API.get("/services"),
                        API.get("/bookings")
                    ]);

                setUsers(usersRes.data.users);
                setServices(servicesRes.data.services);
                setBookings(bookingsRes.data.bookings);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const stats = [
        {
            title: "Total Users",
            value: users.length,
            icon: <PeopleOutlineIcon />,
            color: "#2563EB",
            background: "#EFF6FF"
        },
        {
            title: "Total Services",
            value: services.length,
            icon: <MedicalServicesOutlinedIcon />,
            color: "#7C3AED",
            background: "#F5F3FF"
        },
        {
            title: "Total Bookings",
            value: bookings.length,
            icon: <CalendarMonthIcon />,
            color: "#0891B2",
            background: "#ECFEFF"
        },
        {
            title: "Pending Bookings",
            value: bookings.filter(
                (booking) => booking.status === "pending"
            ).length,
            icon: <AccessTimeIcon />,
            color: "#D97706",
            background: "#FFFBEB"
        },
        {
            title: "Confirmed Bookings",
            value: bookings.filter(
                (booking) => booking.status === "confirmed"
            ).length,
            icon: <EventAvailableIcon />,
            color: "#16A34A",
            background: "#F0FDF4"
        },
        {
            title: "Cancelled Bookings",
            value: bookings.filter(
                (booking) => booking.status === "cancelled"
            ).length,
            icon: <CancelOutlinedIcon />,
            color: "#DC2626",
            background: "#FEF2F2"
        }
    ];

    const actions = [
        {
            title: "Manage Services",
            description: "Add, update and delete services.",
            icon: <MedicalServicesOutlinedIcon />,
            path: "/admin-services"
        },
        {
            title: "Manage Bookings",
            description: "Review and manage appointments.",
            icon: <CalendarMonthIcon />,
            path: "/admin-bookings"
        },
        {
            title: "Manage Users",
            description: "Manage user accounts and roles.",
            icon: <PeopleOutlineIcon />,
            path: "/admin-users"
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
            <Box sx={{ textAlign: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 5 }}>
            <Box
                sx={{
                    background:
                        "linear-gradient(135deg, #0F172A, #1D4ED8)",
                    color: "white",
                    borderRadius: 4,
                    p: { xs: 3, md: 5 },
                    mb: 5
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ mb: 2 }}
                >
                    <DashboardOutlinedIcon
                        sx={{ fontSize: 35 }}
                    />

                    <Typography variant="h4">
                        Admin Dashboard
                    </Typography>
                </Stack>

                <Typography variant="h6" sx={{ mb: 1 }}>
                    Welcome, {user?.name}!
                </Typography>

                <Typography sx={{ color: "#CBD5E1" }}>
                    Monitor and manage your SmartBooking system.
                </Typography>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 4 }}>
                    {error}
                </Alert>
            )}

            {!error && (
                <>
                    <Typography variant="h5" sx={{ mb: 3 }}>
                        System Overview
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, 1fr)",
                                lg: "repeat(3, 1fr)"
                            },
                            gap: 3,
                            mb: 5
                        }}
                    >
                        {stats.map((stat) => (
                            <Card
                                key={stat.title}
                                sx={{
                                    transition: "0.3s",
                                    "&:hover": {
                                        transform: "translateY(-5px)"
                                    }
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        spacing={2}
                                    >
                                        <Box>
                                            <Typography
                                                color="text.secondary"
                                                sx={{ mb: 1 }}
                                            >
                                                {stat.title}
                                            </Typography>

                                            <Typography variant="h3">
                                                {stat.value}
                                            </Typography>
                                        </Box>

                                        <Box
                                            sx={{
                                                width: 65,
                                                height: 65,
                                                flexShrink: 0,
                                                borderRadius: 3,
                                                bgcolor: stat.background,
                                                color: stat.color,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                "& svg": {
                                                    fontSize: 35
                                                }
                                            }}
                                        >
                                            {stat.icon}
                                        </Box>
                                    </Stack>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                </>
            )}

            <Typography variant="h5" sx={{ mb: 3 }}>
                Quick Actions
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "repeat(3, 1fr)"
                    },
                    gap: 3,
                    mb: 5
                }}
            >
                {actions.map((action) => (
                    <Card key={action.title}>
                        <CardContent sx={{ p: 3 }}>
                            <Box
                                sx={{
                                    color: "primary.main",
                                    mb: 2,
                                    "& svg": {
                                        fontSize: 40
                                    }
                                }}
                            >
                                {action.icon}
                            </Box>

                            <Typography variant="h5" sx={{ mb: 1 }}>
                                {action.title}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                {action.description}
                            </Typography>

                            <Button
                                variant="outlined"
                                fullWidth
                                endIcon={<ArrowForwardIcon />}
                                onClick={() => navigate(action.path)}
                            >
                                Manage
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {!error && (
                <>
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
                            onClick={() =>
                                navigate("/admin-bookings")
                            }
                        >
                            View All Bookings
                        </Button>
                    </Stack>

                    <Card>
                        <TableContainer>
                            <Table sx={{ minWidth: 750 }}>
                                <TableHead>
                                    <TableRow
                                        sx={{ bgcolor: "#F1F5F9" }}
                                    >
                                        <TableCell>User</TableCell>
                                        <TableCell>Service</TableCell>
                                        <TableCell>Date</TableCell>
                                        <TableCell>Time</TableCell>
                                        <TableCell>Status</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {bookings.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                                sx={{ py: 5 }}
                                            >
                                                No Bookings Found
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        bookings
                                            .slice(0, 5)
                                            .map((booking) => (
                                                <TableRow
                                                    key={booking._id}
                                                    hover
                                                >
                                                    <TableCell>
                                                        <Typography
                                                            fontWeight={600}
                                                        >
                                                            {booking.user?.name ||
                                                                "Unknown User"}
                                                        </Typography>

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            {booking.user?.email}
                                                        </Typography>
                                                    </TableCell>

                                                    <TableCell>
                                                        {booking.service?.name ||
                                                            "Unavailable Service"}
                                                    </TableCell>

                                                    <TableCell>
                                                        {booking.date.slice(0, 10)}
                                                    </TableCell>

                                                    <TableCell>
                                                        {booking.time}
                                                    </TableCell>

                                                    <TableCell>
                                                        <Chip
                                                            label={booking.status}
                                                            color={
                                                                statusColors[
                                                                    booking.status
                                                                ] || "default"
                                                            }
                                                            size="small"
                                                            sx={{
                                                                textTransform:
                                                                    "capitalize"
                                                            }}
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </>
            )}
        </Container>
    );
};

export default AdminDashboard;
