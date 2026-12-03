import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Container,
    Card,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
    IconButton,
    InputAdornment,
    CircularProgress
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useAuth } from "../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await login({
                email: email.trim(),
                password
            });

            if (data.user.role === "admin") {
                navigate("/admin-dashboard", { replace: true });
            } else {
                navigate("/home", { replace: true });
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "80vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #EFF6FF, #F0FDFA)",
                py: 6
            }}
        >
            <Container maxWidth="xs">
                <Card sx={{ p: { xs: 3, sm: 5 } }}>
                    <Box sx={{ textAlign: "center", mb: 4 }}>
                        <Box
                            sx={{
                                width: 75,
                                height: 75,
                                borderRadius: "50%",
                                bgcolor: "#EFF6FF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mx: "auto",
                                mb: 2
                            }}
                        >
                            <CalendarMonthIcon
                                color="primary"
                                sx={{ fontSize: 40 }}
                            />
                        </Box>

                        <Typography variant="h4" sx={{ mb: 1 }}>
                            Welcome Back
                        </Typography>

                        <Typography color="text.secondary">
                            Sign in to your SmartBooking account
                        </Typography>
                    </Box>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>
                        <Stack spacing={3}>
                            <TextField
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <EmailOutlinedIcon />
                                            </InputAdornment>
                                        )
                                    }
                                }}
                            />

                            <TextField
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockOutlinedIcon />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        showPassword
                                                            ? "Hide password"
                                                            : "Show password"
                                                    }
                                                    onClick={() =>
                                                        setShowPassword(!showPassword)
                                                    }
                                                    edge="end"
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOff />
                                                    ) : (
                                                        <Visibility />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                disabled={loading}
                            >
                                {loading ? (
                                    <CircularProgress size={24} />
                                ) : (
                                    "Login"
                                )}
                            </Button>
                        </Stack>
                    </Box>

                    <Box sx={{ textAlign: "center", mt: 3 }}>
                        <Typography color="text.secondary">
                            Don't have an account?
                        </Typography>

                        <Button onClick={() => navigate("/register")}>
                            Create Account
                        </Button>
                    </Box>
                </Card>
            </Container>
        </Box>
    );
};

export default Login;
