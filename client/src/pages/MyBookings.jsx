import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    Chip,
    Stack,
    TextField,
    MenuItem,
    CircularProgress,
    Alert,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Snackbar
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EventNoteIcon from "@mui/icons-material/EventNote";

import API from "../api/axios";

const MyBookings = () => {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    const fetchBookings = async () => {
        try {
            const res = await API.get("/bookings/my-bookings");

            setBookings(res.data.bookings);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load bookings"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async () => {
        if (!selectedBooking) return;

        setCancelling(true);
        setError("");

        try {
            await API.patch(
                `/bookings/${selectedBooking._id}/cancel`
            );

            setBookings((prev) =>
                prev.map((booking) =>
                    booking._id === selectedBooking._id
                        ? { ...booking, status: "cancelled" }
                        : booking
                )
            );

            setSuccess("Booking cancelled successfully");
            setSelectedBooking(null);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to cancel booking"
            );

            setSelectedBooking(null);
        } finally {
            setCancelling(false);
        }
    };

    const filteredBookings = bookings.filter(
        (booking) =>
            status === "all" || booking.status === status
    );

    const statusColors = {
        pending: "warning",
        confirmed: "success",
        cancelled: "default",
        rejected: "error"
    };

    const stats = [
        {
            title: "Total Bookings",
            value: bookings.length,
            color: "#2563EB"
        },
        {
            title: "Pending",
            value: bookings.filter(
                (booking) => booking.status === "pending"
            ).length,
            color: "#D97706"
        },
        {
            title: "Confirmed",
            value: bookings.filter(
                (booking) => booking.status === "confirmed"
            ).length,
            color: "#16A34A"
        },
        {
            title: "Cancelled",
            value: bookings.filter(
                (booking) => booking.status === "cancelled"
            ).length,
            color: "#64748B"
        }
    ];

    if (loading) {
        return (
            <Box sx={{ textAlign: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography variant="h3" sx={{ mb: 1 }}>
                        My Bookings
                    </Typography>

                    <Typography color="text.secondary">
                        View and manage your appointments.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<CalendarMonthIcon />}
                    onClick={() => navigate("/services")}
                >
                    New Booking
                </Button>
            </Stack>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(2, 1fr)",
                        md: "repeat(4, 1fr)"
                    },
                    gap: 3,
                    mb: 5
                }}
            >
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardContent>
                            <Typography
                                color="text.secondary"
                                sx={{ mb: 1 }}
                            >
                                {stat.title}
                            </Typography>

                            <Typography
                                variant="h3"
                                sx={{ color: stat.color }}
                            >
                                {stat.value}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "center" }}
                spacing={2}
                sx={{ mb: 3 }}
            >
                <Typography variant="h5">
                    Booking History
                </Typography>

                <TextField
                    select
                    label="Filter by Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    sx={{ width: { xs: "100%", sm: 230 } }}
                >
                    <MenuItem value="all">All Bookings</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="confirmed">Confirmed</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                </TextField>
            </Stack>

            {filteredBookings.length === 0 ? (
                <Card sx={{ p: 6, textAlign: "center" }}>
                    <EventNoteIcon
                        color="primary"
                        sx={{ fontSize: 75, mb: 2 }}
                    />

                    <Typography variant="h5" sx={{ mb: 2 }}>
                        No Bookings Found
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        No appointments match your selected status.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => navigate("/services")}
                    >
                        Explore Services
                    </Button>
                </Card>
            ) : (
                <Stack spacing={3}>
                    {filteredBookings.map((booking) => (
                        <Card key={booking._id}>
                            <CardContent sx={{ p: 3 }}>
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
                                        <Typography
                                            variant="h5"
                                            sx={{ mb: 1 }}
                                        >
                                            {booking.service?.name ||
                                                "Unavailable Service"}
                                        </Typography>

                                        <Typography color="text.secondary">
                                            {booking.service?.category}
                                        </Typography>
                                    </Box>

                                    <Chip
                                        label={booking.status}
                                        color={
                                            statusColors[booking.status] ||
                                            "default"
                                        }
                                        sx={{
                                            textTransform: "capitalize",
                                            fontWeight: 600
                                        }}
                                    />
                                </Stack>

                                <Divider sx={{ my: 3 }} />

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(3, 1fr)"
                                        },
                                        gap: 3
                                    }}
                                >
                                    <Box>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <CalendarMonthIcon
                                                color="primary"
                                            />

                                            <Typography color="text.secondary">
                                                Date
                                            </Typography>
                                        </Stack>

                                        <Typography
                                            fontWeight={600}
                                            sx={{ mt: 1 }}
                                        >
                                            {booking.date.slice(0, 10)}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <AccessTimeIcon color="primary" />

                                            <Typography color="text.secondary">
                                                Time
                                            </Typography>
                                        </Stack>

                                        <Typography
                                            fontWeight={600}
                                            sx={{ mt: 1 }}
                                        >
                                            {booking.time}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography color="text.secondary">
                                            Duration
                                        </Typography>

                                        <Typography
                                            fontWeight={600}
                                            sx={{ mt: 1 }}
                                        >
                                            {booking.duration} min
                                        </Typography>
                                    </Box>
                                </Box>

                                {booking.notes && (
                                    <Box
                                        sx={{
                                            bgcolor: "#F8FAFC",
                                            p: 2,
                                            borderRadius: 2,
                                            mt: 3
                                        }}
                                    >
                                        <Typography
                                            fontWeight={600}
                                            sx={{ mb: 1 }}
                                        >
                                            Notes
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            sx={{
                                                overflowWrap: "anywhere"
                                            }}
                                        >
                                            {booking.notes}
                                        </Typography>
                                    </Box>
                                )}

                                {(booking.status === "pending" ||
                                    booking.status === "confirmed") && (
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "flex-end",
                                            mt: 3
                                        }}
                                    >
                                        <Button
                                            variant="outlined"
                                            color="error"
                                            startIcon={<CancelOutlinedIcon />}
                                            onClick={() =>
                                                setSelectedBooking(booking)
                                            }
                                        >
                                            Cancel Booking
                                        </Button>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </Stack>
            )}

            <Dialog
                open={Boolean(selectedBooking)}
                onClose={() => {
                    if (!cancelling) setSelectedBooking(null);
                }}
            >
                <DialogTitle>
                    Cancel Booking
                </DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to cancel this
                        appointment?
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button
                        disabled={cancelling}
                        onClick={() => setSelectedBooking(null)}
                    >
                        Keep Booking
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        disabled={cancelling}
                        onClick={handleCancel}
                    >
                        {cancelling
                            ? "Cancelling..."
                            : "Yes, Cancel"}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={Boolean(success)}
                autoHideDuration={4000}
                onClose={() => setSuccess("")}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setSuccess("")}
                >
                    {success}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default MyBookings;
