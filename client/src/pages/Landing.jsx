import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
    Card,
    CardContent
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: <CalendarMonthIcon />,
            title: "Easy Booking",
            description: "Book your appointments in just a few clicks."
        },
        {
            icon: <AccessTimeIcon />,
            title: "Save Time",
            description: "Manage your appointments anytime and anywhere."
        },
        {
            icon: <ShieldOutlinedIcon />,
            title: "Secure System",
            description: "Your account is protected with secure authentication."
        }
    ];

    const steps = [
        {
            icon: <PersonAddAltIcon />,
            title: "Create Account",
            description: "Register your free SmartBooking account."
        },
        {
            icon: <SearchIcon />,
            title: "Choose Service",
            description: "Explore services and select your preferred one."
        },
        {
            icon: <CheckCircleOutlineIcon />,
            title: "Book Appointment",
            description: "Choose a date and time and submit your booking."
        }
    ];

    return (
        <Box>
            <Box
                sx={{
                    background: "linear-gradient(135deg, #EFF6FF, #F0FDFA)",
                    py: { xs: 8, md: 14 }
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "1fr 1fr"
                            },
                            alignItems: "center",
                            gap: 6
                        }}
                    >
                        <Box>
                            <Typography
                                color="primary"
                                fontWeight={700}
                                sx={{ mb: 2 }}
                            >
                                SMART APPOINTMENT SYSTEM
                            </Typography>

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: {
                                        xs: "2.5rem",
                                        md: "3.8rem"
                                    },
                                    lineHeight: 1.2,
                                    mb: 3
                                }}
                            >
                                Book Smarter.
                                <Box
                                    component="span"
                                    sx={{
                                        display: "block",
                                        color: "primary.main"
                                    }}
                                >
                                    Save Your Time.
                                </Box>
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{
                                    fontSize: 18,
                                    lineHeight: 1.8,
                                    mb: 4
                                }}
                            >
                                Discover services, schedule appointments,
                                and manage your bookings easily with
                                SmartBooking.
                            </Typography>

                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={2}
                            >
                                <Button
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForwardIcon />}
                                    onClick={() => navigate("/register")}
                                >
                                    Get Started
                                </Button>

                                <Button
                                    variant="outlined"
                                    size="large"
                                    onClick={() => navigate("/services")}
                                >
                                    Explore Services
                                </Button>
                            </Stack>
                        </Box>

                        <Card
                            sx={{
                                p: { xs: 3, md: 5 },
                                textAlign: "center"
                            }}
                        >
                            <EventAvailableIcon
                                color="primary"
                                sx={{ fontSize: 120, mb: 2 }}
                            />

                            <Typography variant="h4" sx={{ mb: 2 }}>
                                Your Next Appointment
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                Simple, fast and convenient booking.
                            </Typography>

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={() => navigate("/services")}
                            >
                                Book Now
                            </Button>
                        </Card>
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 10 }}>
                <Typography
                    variant="h3"
                    textAlign="center"
                    sx={{ mb: 2 }}
                >
                    Why SmartBooking?
                </Typography>

                <Typography
                    textAlign="center"
                    color="text.secondary"
                    sx={{ mb: 6 }}
                >
                    Everything you need to manage your appointments.
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(3, 1fr)"
                        },
                        gap: 3
                    }}
                >
                    {features.map((feature) => (
                        <Card
                            key={feature.title}
                            sx={{
                                textAlign: "center",
                                p: 3,
                                transition: "0.3s",
                                "&:hover": {
                                    transform: "translateY(-6px)"
                                }
                            }}
                        >
                            <CardContent>
                                <Box
                                    sx={{
                                        color: "primary.main",
                                        mb: 2,
                                        "& svg": { fontSize: 50 }
                                    }}
                                >
                                    {feature.icon}
                                </Box>

                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    {feature.title}
                                </Typography>

                                <Typography color="text.secondary">
                                    {feature.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Container>

            <Box sx={{ bgcolor: "#EFF6FF", py: 10 }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h3"
                        textAlign="center"
                        sx={{ mb: 2 }}
                    >
                        How It Works
                    </Typography>

                    <Typography
                        textAlign="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        Book your appointment in three simple steps.
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "repeat(3, 1fr)"
                            },
                            gap: 4
                        }}
                    >
                        {steps.map((step, index) => (
                            <Box
                                key={step.title}
                                sx={{ textAlign: "center" }}
                            >
                                <Box
                                    sx={{
                                        width: 45,
                                        height: 45,
                                        borderRadius: "50%",
                                        bgcolor: "primary.main",
                                        color: "white",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        mx: "auto",
                                        mb: 3,
                                        fontWeight: 700
                                    }}
                                >
                                    {index + 1}
                                </Box>

                                <Box
                                    sx={{
                                        color: "primary.main",
                                        mb: 2,
                                        "& svg": { fontSize: 45 }
                                    }}
                                >
                                    {step.icon}
                                </Box>

                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    {step.title}
                                </Typography>

                                <Typography color="text.secondary">
                                    {step.description}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Container>
            </Box>

            <Box
                sx={{
                    bgcolor: "primary.main",
                    color: "white",
                    py: 8,
                    textAlign: "center"
                }}
            >
                <Container maxWidth="md">
                    <Typography variant="h3" sx={{ mb: 2 }}>
                        Ready to Get Started?
                    </Typography>

                    <Typography sx={{ mb: 4 }}>
                        Create your account and book your first appointment.
                    </Typography>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="center"
                        spacing={2}
                    >
                        <Button
                            variant="contained"
                            onClick={() => navigate("/register")}
                            sx={{
                                bgcolor: "white",
                                color: "primary.main",
                                "&:hover": {
                                    bgcolor: "#E2E8F0"
                                }
                            }}
                        >
                            Create Account
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={() => navigate("/login")}
                            sx={{
                                color: "white",
                                borderColor: "white"
                            }}
                        >
                            Login
                        </Button>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
};

export default Landing;
