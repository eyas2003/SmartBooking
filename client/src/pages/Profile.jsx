import {
    Box,
    Container,
    Card,
    Typography,
    Avatar,
    Stack,
    Divider,
    Chip,
    Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import PersonOutlineIcon from "@mui/icons-material/Person";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LogoutIcon from "@mui/icons-material/Logout";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

import { useAuth } from "../context/AuthContext";

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    const userDetails = [
        {
            icon: <PersonOutlineIcon />,
            label: "Full Name",
            value: user?.name
        },
        {
            icon: <EmailOutlinedIcon />,
            label: "Email Address",
            value: user?.email
        },
        {
            icon: <ShieldOutlinedIcon />,
            label: "Account Role",
            value: user?.role
        }
    ];

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Typography variant="h3" sx={{ mb: 1 }}>
                My Profile
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 4 }}>
                View your personal and account information.
            </Typography>

            <Card sx={{ overflow: "hidden" }}>
                <Box
                    sx={{
                        height: 150,
                        background:
                            "linear-gradient(135deg, #2563EB, #14B8A6)"
                    }}
                />

                <Box sx={{ px: { xs: 3, md: 5 }, pb: 5 }}>
                    <Avatar
                        sx={{
                            width: 110,
                            height: 110,
                            bgcolor: "primary.main",
                            fontSize: 45,
                            fontWeight: 700,
                            border: "5px solid white",
                            mt: -7,
                            mb: 2
                        }}
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>

                    <Typography variant="h4" sx={{ mb: 1 }}>
                        {user?.name}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        {user?.email}
                    </Typography>

                    <Chip
                        icon={<VerifiedUserOutlinedIcon />}
                        label={
                            user?.role === "admin"
                                ? "Administrator"
                                : "User Account"
                        }
                        color="primary"
                        variant="outlined"
                    />

                    <Divider sx={{ my: 4 }} />

                    <Typography variant="h5" sx={{ mb: 3 }}>
                        Personal Information
                    </Typography>

                    <Stack spacing={3}>
                        {userDetails.map((detail) => (
                            <Stack
                                key={detail.label}
                                direction="row"
                                alignItems="center"
                                spacing={2}
                            >
                                <Box
                                    sx={{
                                        width: 50,
                                        height: 50,
                                        flexShrink: 0,
                                        borderRadius: 3,
                                        bgcolor: "#EFF6FF",
                                        color: "primary.main",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}
                                >
                                    {detail.icon}
                                </Box>

                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {detail.label}
                                    </Typography>

                                    <Typography
                                        fontWeight={600}
                                        sx={{
                                            textTransform:
                                                detail.label === "Account Role"
                                                    ? "capitalize"
                                                    : "none",
                                            overflowWrap: "anywhere"
                                        }}
                                    >
                                        {detail.value}
                                    </Typography>
                                </Box>
                            </Stack>
                        ))}
                    </Stack>

                    <Divider sx={{ my: 4 }} />

                    <Typography variant="h5" sx={{ mb: 3 }}>
                        Account Actions
                    </Typography>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                    >
                        <Button
                            variant="contained"
                            startIcon={<CalendarMonthIcon />}
                            onClick={() =>
                                navigate(
                                    user?.role === "admin"
                                        ? "/admin-dashboard"
                                        : "/my-bookings"
                                )
                            }
                        >
                            {user?.role === "admin"
                                ? "Admin Dashboard"
                                : "My Bookings"}
                        </Button>

                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<LogoutIcon />}
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>
                    </Stack>
                </Box>
            </Card>
        </Container>
    );
};

export default Profile;
