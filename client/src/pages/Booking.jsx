import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    TextField,
    Button,
    Stack,
    Alert,
    CircularProgress,
    Divider,
    Chip
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import API from "../api/axios";

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState(null);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [notes, setNotes] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Amman",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());

    useEffect(() => {
        const fetchService = async () => {
            try {
                const res = await API.get(`/services/${id}`);

                if (!res.data.service.isActive) {
                    setError("This service is not available");
                    return;
                }

                setService(res.data.service);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load service"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchService();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!date || !time) {
            setError("Please select a date and time");
            return;
        }

        const appointment = new Date(`${date}T${time}:00+03:00`);

        if (appointment <= new Date()) {
            setError("Cannot book a past appointment");
            return;
        }

        setSubmitting(true);

        try {
            await API.post("/bookings", {
                service: id,
                date,
                time,
                notes
            });

            setSuccess(true);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create booking"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ textAlign: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!service) {
        return (
            <Container maxWidth="md" sx={{ py: 6 }}>
                <Alert severity="error">
                    {error || "Service not found"}
                </Alert>

                <Button
                    sx={{ mt: 3 }}
                    onClick={() => navigate("/services")}
                >
                    Back to Services
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/services")}
                sx={{ mb: 3 }}
            >
                Back to Services
            </Button>

            <Typography variant="h3" sx={{ mb: 1 }}>
                Book Appointment
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 5 }}>
                Select your preferred date and time.
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1.5fr"
                    },
                    gap: 4,
                    alignItems: "start"
                }}
            >
                <Card>
                    {service.image ? (
                        <Box
                            component="img"
                            src={service.image}
                            alt={service.name}
                            sx={{
                                width: "100%",
                                height: 220,
                                objectFit: "cover"
                            }}
                        />
                    ) : (
                        <Box
                            sx={{
                                height: 220,
                                bgcolor: "#EFF6FF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >
                            <CalendarMonthIcon
                                color="primary"
                                sx={{ fontSize: 100 }}
                            />
                        </Box>
                    )}

                    <CardContent sx={{ p: 3 }}>
                        <Chip
                            label={service.category}
                            color="primary"
                            variant="outlined"
                            sx={{ mb: 2 }}
                        />

                        <Typography variant="h4" sx={{ mb: 2 }}>
                            {service.name}
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 3 }}
                        >
                            {service.description}
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        <Stack spacing={2}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography color="text.secondary">
                                    Service Price
                                </Typography>

                                <Typography
                                    variant="h5"
                                    color="primary"
                                >
                                    {service.price} JOD
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1}
                                >
                                    <AccessTimeIcon color="action" />

                                    <Typography color="text.secondary">
                                        Duration
                                    </Typography>
                                </Stack>

                                <Typography fontWeight={600}>
                                    {service.duration} min
                                </Typography>
                            </Stack>
                        </Stack>
                    </CardContent>
                </Card>

                <Card sx={{ p: { xs: 3, md: 4 } }}>
                    {success ? (
                        <Box sx={{ textAlign: "center", py: 4 }}>
                            <EventAvailableIcon
                                color="success"
                                sx={{ fontSize: 85, mb: 2 }}
                            />

                            <Typography variant="h4" sx={{ mb: 2 }}>
                                Booking Successful!
                            </Typography>

                            <Alert severity="success" sx={{ mb: 3 }}>
                                Your appointment is pending admin approval.
                            </Alert>

                            <Button
                                variant="contained"
                                fullWidth
                                onClick={() => navigate("/my-bookings")}
                            >
                                View My Bookings
                            </Button>
                        </Box>
                    ) : (
                        <>
                            <Typography variant="h5" sx={{ mb: 1 }}>
                                Appointment Details
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 4 }}
                            >
                                Fill in your booking information.
                            </Typography>

                            {error && (
                                <Alert severity="error" sx={{ mb: 3 }}>
                                    {error}
                                </Alert>
                            )}

                            <Box
                                component="form"
                                onSubmit={handleSubmit}
                            >
                                <Stack spacing={3}>
                                    <TextField
                                        label="Appointment Date"
                                        type="date"
                                        value={date}
                                        onChange={(e) =>
                                            setDate(e.target.value)
                                        }
                                        required
                                        slotProps={{
                                            inputLabel: {
                                                shrink: true
                                            },
                                            htmlInput: {
                                                min: today
                                            }
                                        }}
                                    />

                                    <TextField
                                        label="Appointment Time"
                                        type="time"
                                        value={time}
                                        onChange={(e) =>
                                            setTime(e.target.value)
                                        }
                                        required
                                        helperText="Jordan local time"
                                        slotProps={{
                                            inputLabel: {
                                                shrink: true
                                            }
                                        }}
                                    />

                                    <TextField
                                        label="Additional Notes"
                                        placeholder="Write any additional notes..."
                                        multiline
                                        rows={4}
                                        value={notes}
                                        onChange={(e) =>
                                            setNotes(e.target.value)
                                        }
                                    />

                                    <Alert severity="info">
                                        Your booking will be pending
                                        until approved by the admin.
                                    </Alert>

                                    <Divider />

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="h6">
                                            Total Price
                                        </Typography>

                                        <Typography
                                            variant="h5"
                                            color="primary"
                                            fontWeight={700}
                                        >
                                            {service.price} JOD
                                        </Typography>
                                    </Stack>

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                        disabled={submitting}
                                        startIcon={
                                            !submitting &&
                                            <CalendarMonthIcon />
                                        }
                                    >
                                        {submitting ? (
                                            <CircularProgress
                                                size={24}
                                                color="inherit"
                                            />
                                        ) : (
                                            "Confirm Booking"
                                        )}
                                    </Button>
                                </Stack>
                            </Box>
                        </>
                    )}
                </Card>
            </Box>
        </Container>
    );
};

export default Booking;
