import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    CardMedia,
    Button,
    TextField,
    MenuItem,
    InputAdornment,
    CircularProgress,
    Alert,
    Chip,
    Stack
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Services = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await API.get("/services");

                setServices(
                    res.data.services.filter(
                        (service) => service.isActive
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load services"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    const categories = [
        ...new Set(
            services.map((service) => service.category)
        )
    ];

    const filteredServices = services.filter((service) => {
        const matchesSearch = service.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "all" ||
            service.category === category;

        return matchesSearch && matchesCategory;
    });

    const handleBooking = (id) => {
        if (!user) {
            navigate("/login");
            return;
        }

        navigate(`/booking/${id}`);
    };

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Box sx={{ textAlign: "center", mb: 5 }}>
                <Typography
                    variant="h3"
                    sx={{ mb: 2 }}
                >
                    Our Services
                </Typography>

                <Typography color="text.secondary">
                    Discover our available services and book
                    your next appointment.
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "2fr 1fr"
                    },
                    gap: 2,
                    mb: 4
                }}
            >
                <TextField
                    label="Search Services"
                    placeholder="Search by service name..."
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
                    label="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <MenuItem value="all">
                        All Categories
                    </MenuItem>

                    {categories.map((item) => (
                        <MenuItem key={item} value={item}>
                            {item}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>

            {loading ? (
                <Box sx={{ textAlign: "center", py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : error ? (
                <Alert severity="error">
                    {error}
                </Alert>
            ) : (
                <>
                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        {filteredServices.length} Services Found
                    </Typography>

                    {filteredServices.length === 0 ? (
                        <Card sx={{ p: 6, textAlign: "center" }}>
                            <SearchIcon
                                color="primary"
                                sx={{ fontSize: 65, mb: 2 }}
                            />

                            <Typography variant="h5" sx={{ mb: 1 }}>
                                No Services Found
                            </Typography>

                            <Typography color="text.secondary">
                                Try another search or category.
                            </Typography>

                            <Button
                                sx={{ mt: 2 }}
                                onClick={() => {
                                    setSearch("");
                                    setCategory("all");
                                }}
                            >
                                Clear Filters
                            </Button>
                        </Card>
                    ) : (
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                    md: "repeat(3, 1fr)"
                                },
                                gap: 3
                            }}
                        >
                            {filteredServices.map((service) => (
                                <Card
                                    key={service._id}
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        overflow: "hidden",
                                        transition: "0.3s",
                                        "&:hover": {
                                            transform: "translateY(-5px)",
                                            boxShadow: 4
                                        }
                                    }}
                                >
                                    {service.image ? (
                                        <CardMedia
                                            component="img"
                                            height="200"
                                            image={service.image}
                                            alt={service.name}
                                        />
                                    ) : (
                                        <Box
                                            sx={{
                                                height: 200,
                                                bgcolor: "#EFF6FF",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            <MedicalServicesOutlinedIcon
                                                color="primary"
                                                sx={{ fontSize: 85 }}
                                            />
                                        </Box>
                                    )}

                                    <CardContent
                                        sx={{
                                            flexGrow: 1,
                                            display: "flex",
                                            flexDirection: "column"
                                        }}
                                    >
                                        <Box sx={{ mb: 2 }}>
                                            <Chip
                                                label={service.category}
                                                color="primary"
                                                size="small"
                                                variant="outlined"
                                            />
                                        </Box>

                                        <Typography
                                            variant="h5"
                                            sx={{ mb: 2 }}
                                        >
                                            {service.name}
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                            sx={{
                                                mb: 3,
                                                flexGrow: 1,
                                                overflowWrap: "anywhere"
                                            }}
                                        >
                                            {service.description}
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            sx={{ mb: 3 }}
                                        >
                                            <Typography
                                                variant="h5"
                                                color="primary"
                                                fontWeight={700}
                                            >
                                                {service.price} JOD
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                spacing={1}
                                            >
                                                <AccessTimeIcon
                                                    color="action"
                                                    fontSize="small"
                                                />

                                                <Typography
                                                    color="text.secondary"
                                                    variant="body2"
                                                >
                                                    {service.duration} min
                                                </Typography>
                                            </Stack>
                                        </Stack>

                                        <Button
                                            variant="contained"
                                            fullWidth
                                            startIcon={<CalendarMonthIcon />}
                                            onClick={() =>
                                                handleBooking(service._id)
                                            }
                                        >
                                            Book Now
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    )}
                </>
            )}
        </Container>
    );
};

export default Services;
