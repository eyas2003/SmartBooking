import { useState, useEffect } from "react";

import {
    Box,
    Container,
    Typography,
    Card,
    Button,
    Stack,
    TextField,
    MenuItem,
    InputAdornment,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    Tooltip,
    CircularProgress,
    Alert,
    Snackbar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircle";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import DeleteOutlineIcon from "@mui/icons-material/Delete";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import RefreshIcon from "@mui/icons-material/Refresh";

import API from "../api/axios";

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedBooking, setSelectedBooking] = useState(null);
    const [action, setAction] = useState("");

    const fetchBookings = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await API.get("/bookings");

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

    const handleAction = (booking, selectedAction) => {
        setSelectedBooking(booking);
        setAction(selectedAction);
    };

    const handleClose = () => {
        if (!processing) {
            setSelectedBooking(null);
            setAction("");
        }
    };

    const handleConfirmAction = async () => {
        if (!selectedBooking) return;

        setProcessing(true);
        setError("");

        try {
            if (action === "delete") {
                await API.delete(
                    `/bookings/${selectedBooking._id}`
                );

                setSuccess("Booking deleted successfully");
            } else {
                await API.patch(
                    `/bookings/${selectedBooking._id}/status`,
                    {
                        status: action
                    }
                );

                setSuccess(
                    action === "confirmed"
                        ? "Booking confirmed successfully"
                        : "Booking rejected successfully"
                );
            }

            setSelectedBooking(null);
            setAction("");

            await fetchBookings();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to process booking"
            );

            setSelectedBooking(null);
            setAction("");
        } finally {
            setProcessing(false);
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            (booking.user?.name || "")
                .toLowerCase()
                .includes(keyword) ||
            (booking.user?.email || "")
                .toLowerCase()
                .includes(keyword) ||
            (booking.service?.name || "")
                .toLowerCase()
                .includes(keyword);

        const matchesStatus =
            status === "all" ||
            booking.status === status;

        return matchesSearch && matchesStatus;
    });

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
            title: "Rejected",
            value: bookings.filter(
                (booking) => booking.status === "rejected"
            ).length,
            color: "#DC2626"
        },
        {
            title: "Cancelled",
            value: bookings.filter(
                (booking) => booking.status === "cancelled"
            ).length,
            color: "#64748B"
        }
    ];

    const actionTitles = {
        confirmed: "Confirm Booking",
        rejected: "Reject Booking",
        delete: "Delete Booking"
    };

    return (
        <Container maxWidth="xl" sx={{ py: 5 }}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "center" }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography variant="h3" sx={{ mb: 1 }}>
                        Manage Bookings
                    </Typography>

                    <Typography color="text.secondary">
                        View and manage all customer appointments.
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={fetchBookings}
                    disabled={loading || processing}
                >
                    Refresh
                </Button>
            </Stack>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            {!loading && (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "repeat(2, 1fr)",
                            sm: "repeat(3, 1fr)",
                            lg: "repeat(5, 1fr)"
                        },
                        gap: 3,
                        mb: 4
                    }}
                >
                    {stats.map((stat) => (
                        <Card key={stat.title} sx={{ p: 3 }}>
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
                        </Card>
                    ))}
                </Box>
            )}

            <Card sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ mb: 3 }}>
                    All Bookings
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "2fr 1fr"
                        },
                        gap: 2,
                        mb: 3
                    }}
                >
                    <TextField
                        placeholder="Search by user, email or service..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                )
                            }
                        }}
                    />

                    <TextField
                        select
                        label="Filter by Status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <MenuItem value="all">All Bookings</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="confirmed">Confirmed</MenuItem>
                        <MenuItem value="rejected">Rejected</MenuItem>
                        <MenuItem value="cancelled">Cancelled</MenuItem>
                    </TextField>
                </Box>

                {loading ? (
                    <Box sx={{ textAlign: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <TableContainer>
                        <Table sx={{ minWidth: 1050 }}>
                            <TableHead>
                                <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                                    <TableCell>User</TableCell>
                                    <TableCell>Service</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Time</TableCell>
                                    <TableCell>Duration</TableCell>
                                    <TableCell>Notes</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="center">
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {filteredBookings.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={8}
                                            align="center"
                                            sx={{ py: 6 }}
                                        >
                                            <CalendarMonthIcon
                                                color="primary"
                                                sx={{ fontSize: 60, mb: 2 }}
                                            />

                                            <Typography variant="h6">
                                                No Bookings Found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredBookings.map((booking) => (
                                        <TableRow
                                            key={booking._id}
                                            hover
                                        >
                                            <TableCell>
                                                <Typography fontWeight={600}>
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
                                                {booking.duration} min
                                            </TableCell>

                                            <TableCell
                                                sx={{
                                                    maxWidth: 220,
                                                    overflowWrap: "anywhere"
                                                }}
                                            >
                                                {booking.notes || "â€”"}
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

                                            <TableCell align="center">
                                                <Stack
                                                    direction="row"
                                                    justifyContent="center"
                                                >
                                                    {booking.status ===
                                                        "pending" && (
                                                        <>
                                                            <Tooltip title="Confirm Booking">
                                                                <IconButton
                                                                    color="success"
                                                                    aria-label="Confirm booking"
                                                                    disabled={processing}
                                                                    onClick={() =>
                                                                        handleAction(
                                                                            booking,
                                                                            "confirmed"
                                                                        )
                                                                    }
                                                                >
                                                                    <CheckCircleOutlineIcon />
                                                                </IconButton>
                                                            </Tooltip>

                                                            <Tooltip title="Reject Booking">
                                                                <IconButton
                                                                    color="warning"
                                                                    aria-label="Reject booking"
                                                                    disabled={processing}
                                                                    onClick={() =>
                                                                        handleAction(
                                                                            booking,
                                                                            "rejected"
                                                                        )
                                                                    }
                                                                >
                                                                    <CancelOutlinedIcon />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </>
                                                    )}

                                                    <Tooltip title="Delete Booking">
                                                        <IconButton
                                                            color="error"
                                                            aria-label="Delete booking"
                                                            disabled={processing}
                                                            onClick={() =>
                                                                handleAction(
                                                                    booking,
                                                                    "delete"
                                                                )
                                                            }
                                                        >
                                                            <DeleteOutlineIcon />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Card>

            <Dialog
                open={Boolean(selectedBooking)}
                onClose={handleClose}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>
                    {actionTitles[action]}
                </DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to{" "}
                        {action === "confirmed"
                            ? "confirm"
                            : action === "rejected"
                                ? "reject"
                                : "delete"}{" "}
                        this booking?
                    </DialogContentText>

                    <Box
                        sx={{
                            bgcolor: "#F8FAFC",
                            borderRadius: 2,
                            p: 2,
                            mt: 2
                        }}
                    >
                        <Typography fontWeight={600}>
                            {selectedBooking?.service?.name ||
                                "Unavailable Service"}
                        </Typography>

                        <Typography color="text.secondary">
                            {selectedBooking?.user?.name}
                        </Typography>

                        <Typography color="text.secondary">
                            {selectedBooking?.date?.slice(0, 10)}
                            {" | "}
                            {selectedBooking?.time}
                        </Typography>
                    </Box>

                    {action === "delete" && (
                        <Alert severity="warning" sx={{ mt: 2 }}>
                            This action cannot be undone.
                        </Alert>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={handleClose}
                        disabled={processing}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        color={
                            action === "confirmed"
                                ? "success"
                                : "error"
                        }
                        disabled={processing}
                        onClick={handleConfirmAction}
                    >
                        {processing
                            ? "Processing..."
                            : action === "confirmed"
                                ? "Confirm"
                                : action === "rejected"
                                    ? "Reject"
                                    : "Delete"}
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

export default AdminBookings;
