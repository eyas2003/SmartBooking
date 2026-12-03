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
    Avatar,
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
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/Delete";
import PeopleOutlineIcon from "@mui/icons-material/People";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import PersonOutlineIcon from "@mui/icons-material/Person";
import RefreshIcon from "@mui/icons-material/Refresh";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const AdminUsers = () => {
    const { user } = useAuth();

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");
    const [success, setSuccess] = useState("");

    const [editingUser, setEditingUser] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "user"
    });

    const fetchUsers = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await API.get("/users");

            setUsers(res.data.users);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEdit = (selected) => {
        setEditingUser(selected);
        setFormError("");

        setForm({
            name: selected.name,
            email: selected.email,
            role: selected.role
        });
    };

    const handleCloseEdit = () => {
        if (!processing) {
            setEditingUser(null);
            setFormError("");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!editingUser) return;

        setFormError("");

        if (!form.name.trim() || !form.email.trim()) {
            setFormError("Please fill in all required fields");
            return;
        }

        setProcessing(true);

        try {
            await API.put(`/users/${editingUser._id}`, {
                name: form.name.trim(),
                email: form.email.trim(),
                role: form.role
            });

            setSuccess("User updated successfully");
            setEditingUser(null);

            await fetchUsers();
        } catch (error) {
            setFormError(
                error.response?.data?.message ||
                "Failed to update user"
            );
        } finally {
            setProcessing(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedUser) return;

        setProcessing(true);
        setError("");

        try {
            await API.delete(`/users/${selectedUser._id}`);

            setSuccess("User deleted successfully");
            setSelectedUser(null);

            await fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete user"
            );

            setSelectedUser(null);
        } finally {
            setProcessing(false);
        }
    };

    const filteredUsers = users.filter((item) => {
        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            item.name.toLowerCase().includes(keyword) ||
            item.email.toLowerCase().includes(keyword);

        const matchesRole =
            role === "all" || item.role === role;

        return matchesSearch && matchesRole;
    });

    const stats = [
        {
            title: "Total Accounts",
            value: users.length,
            icon: <PeopleOutlineIcon />,
            color: "#2563EB",
            background: "#EFF6FF"
        },
        {
            title: "Regular Users",
            value: users.filter(
                (item) => item.role === "user"
            ).length,
            icon: <PersonOutlineIcon />,
            color: "#16A34A",
            background: "#F0FDF4"
        },
        {
            title: "Administrators",
            value: users.filter(
                (item) => item.role === "admin"
            ).length,
            icon: <AdminPanelSettingsOutlinedIcon />,
            color: "#7C3AED",
            background: "#F5F3FF"
        }
    ];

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
                        Manage Users
                    </Typography>

                    <Typography color="text.secondary">
                        View and manage user accounts and permissions.
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={fetchUsers}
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

            {!loading && !error && (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(3, 1fr)"
                        },
                        gap: 3,
                        mb: 4
                    }}
                >
                    {stats.map((stat) => (
                        <Card key={stat.title} sx={{ p: 3 }}>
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
                                        width: 60,
                                        height: 60,
                                        flexShrink: 0,
                                        borderRadius: 3,
                                        bgcolor: stat.background,
                                        color: stat.color,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        "& svg": {
                                            fontSize: 32
                                        }
                                    }}
                                >
                                    {stat.icon}
                                </Box>
                            </Stack>
                        </Card>
                    ))}
                </Box>
            )}

            <Card sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ mb: 3 }}>
                    All Users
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
                        placeholder="Search by name or email..."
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
                        label="Filter by Role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <MenuItem value="all">All Users</MenuItem>
                        <MenuItem value="user">Users</MenuItem>
                        <MenuItem value="admin">Administrators</MenuItem>
                    </TextField>
                </Box>

                {loading ? (
                    <Box sx={{ textAlign: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <TableContainer>
                        <Table sx={{ minWidth: 750 }}>
                            <TableHead>
                                <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                                    <TableCell>User</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Role</TableCell>
                                    <TableCell>Joined Date</TableCell>
                                    <TableCell align="center">
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {filteredUsers.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            align="center"
                                            sx={{ py: 6 }}
                                        >
                                            <PeopleOutlineIcon
                                                color="primary"
                                                sx={{ fontSize: 60, mb: 2 }}
                                            />

                                            <Typography variant="h6">
                                                No Users Found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredUsers.map((item) => (
                                        <TableRow key={item._id} hover>
                                            <TableCell>
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={2}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            bgcolor:
                                                                item.role === "admin"
                                                                    ? "#7C3AED"
                                                                    : "#2563EB"
                                                        }}
                                                    >
                                                        {item.name
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </Avatar>

                                                    <Box>
                                                        <Typography fontWeight={600}>
                                                            {item.name}
                                                        </Typography>

                                                        {item._id === user?.id && (
                                                            <Typography
                                                                variant="caption"
                                                                color="primary"
                                                            >
                                                                Your Account
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                </Stack>
                                            </TableCell>

                                            <TableCell>
                                                {item.email}
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={
                                                        item.role === "admin"
                                                            ? "Admin"
                                                            : "User"
                                                    }
                                                    color={
                                                        item.role === "admin"
                                                            ? "secondary"
                                                            : "primary"
                                                    }
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            </TableCell>

                                            <TableCell>
                                                {item.createdAt?.slice(0, 10) ||
                                                    "â€”"}
                                            </TableCell>

                                            <TableCell align="center">
                                                <Tooltip title="Edit User">
                                                    <span>
                                                        <IconButton
                                                            color="primary"
                                                            aria-label="Edit user"
                                                            disabled={
                                                                processing ||
                                                                item._id === user?.id
                                                            }
                                                            onClick={() =>
                                                                handleEdit(item)
                                                            }
                                                        >
                                                            <EditOutlinedIcon />
                                                        </IconButton>
                                                    </span>
                                                </Tooltip>

                                                <Tooltip
                                                    title={
                                                        item._id === user?.id
                                                            ? "Cannot delete your own account"
                                                            : "Delete User"
                                                    }
                                                >
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label="Delete user"
                                                            disabled={
                                                                processing ||
                                                                item._id === user?.id
                                                            }
                                                            onClick={() =>
                                                                setSelectedUser(item)
                                                            }
                                                        >
                                                            <DeleteOutlineIcon />
                                                        </IconButton>
                                                    </span>
                                                </Tooltip>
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
                open={Boolean(editingUser)}
                onClose={handleCloseEdit}
                fullWidth
                maxWidth="sm"
            >
                <Box component="form" onSubmit={handleUpdate}>
                    <DialogTitle>Edit User</DialogTitle>

                    <DialogContent dividers>
                        {formError && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {formError}
                            </Alert>
                        )}

                        <Stack spacing={3}>
                            <TextField
                                label="Full Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <TextField
                                label="Email Address"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />

                            <TextField
                                select
                                label="Account Role"
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                            >
                                <MenuItem value="user">
                                    User
                                </MenuItem>

                                <MenuItem value="admin">
                                    Administrator
                                </MenuItem>
                            </TextField>

                            {form.role === "admin" && (
                                <Alert severity="warning">
                                    Administrators have access to
                                    system management features.
                                </Alert>
                            )}
                        </Stack>
                    </DialogContent>

                    <DialogActions sx={{ p: 2 }}>
                        <Button
                            onClick={handleCloseEdit}
                            disabled={processing}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={processing}
                        >
                            {processing
                                ? "Saving..."
                                : "Update User"}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>

            <Dialog
                open={Boolean(selectedUser)}
                onClose={() => {
                    if (!processing) setSelectedUser(null);
                }}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>Delete User</DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete the account
                        of {selectedUser?.name}?
                    </DialogContentText>

                    <Alert severity="warning" sx={{ mt: 2 }}>
                        This action cannot be undone.
                    </Alert>
                </DialogContent>

                <DialogActions>
                    <Button
                        disabled={processing}
                        onClick={() => setSelectedUser(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        disabled={processing}
                        onClick={handleDelete}
                    >
                        {processing ? "Deleting..." : "Delete"}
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

export default AdminUsers;
