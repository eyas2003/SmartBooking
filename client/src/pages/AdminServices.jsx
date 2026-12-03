import { useState, useEffect } from "react";

import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    Stack,
    TextField,
    InputAdornment,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    DialogContentText,
    FormControlLabel,
    Switch,
    CircularProgress,
    Alert,
    Snackbar,
    Tooltip
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";

import API from "../api/axios";

const initialForm = {
    name: "",
    description: "",
    category: "",
    price: "",
    duration: "",
    image: "",
    isActive: true
};

const AdminServices = () => {
    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState(initialForm);

    const [open, setOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [selectedService, setSelectedService] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");
    const [success, setSuccess] = useState("");
    const [deleteError, setDeleteError] = useState("");

    const fetchServices = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await API.get("/services");
            setServices(res.data.services);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load services"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAdd = () => {
        setForm(initialForm);
        setEditingId(null);
        setFormError("");
        setOpen(true);
    };

    const handleEdit = (service) => {
        setEditingId(service._id);

        setForm({
            name: service.name,
            description: service.description,
            category: service.category,
            price: service.price,
            duration: service.duration,
            image: service.image || "",
            isActive: service.isActive
        });

        setFormError("");
        setOpen(true);
    };

    const handleClose = () => {
        if (!saving) {
            setOpen(false);
            setEditingId(null);
            setForm(initialForm);
            setFormError("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (
            !form.name.trim() ||
            !form.description.trim() ||
            !form.category.trim()
        ) {
            setFormError("Please fill in all required fields");
            return;
        }

        const price = Number(form.price);
        const duration = Number(form.duration);

        if (
            form.price === "" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            setFormError("Please enter a valid price");
            return;
        }

        if (
            !Number.isInteger(duration) ||
            duration < 1 ||
            duration > 1440
        ) {
            setFormError(
                "Duration must be between 1 and 1440 minutes"
            );
            return;
        }

        setSaving(true);
        setDeleteError("");
        setSuccess("");

        const serviceData = {
            name: form.name.trim(),
            description: form.description.trim(),
            category: form.category.trim(),
            price,
            duration,
            image: form.image.trim()
        };

        try {
            if (editingId) {
                await API.put(`/services/${editingId}`, {
                    ...serviceData,
                    isActive: form.isActive
                });

                setSuccess("Service updated successfully");
            } else {
                await API.post("/services", serviceData);

                setSuccess("Service created successfully");
            }

            setOpen(false);
            setForm(initialForm);
            setEditingId(null);

            await fetchServices();
        } catch (error) {
            setFormError(
                error.response?.data?.message ||
                "Failed to save service"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedService) return;

        setDeleting(true);
        setError("");
        setSuccess("");
        setDeleteError("");

        try {
            const res = await API.delete(
                `/services/${selectedService._id}`
            );

            setSuccess(res.data.message || "Service deleted successfully");
            setSelectedService(null);

            await fetchServices();
        } catch (error) {
            setDeleteError(
                error.response?.data?.message ||
                "Failed to delete service"
            );
            setSelectedService(null);
        } finally {
            setDeleting(false);
        }
    };

    const filteredServices = services.filter((service) => {
        const keyword = search.trim().toLowerCase();

        return (
            service.name.toLowerCase().includes(keyword) ||
            service.category.toLowerCase().includes(keyword)
        );
    });

    const activeServices = services.filter(
        (service) => service.isActive
    ).length;

    const inactiveServices = services.filter(
        (service) => !service.isActive
    ).length;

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
                        Manage Services
                    </Typography>

                    <Typography color="text.secondary">
                        Add, update and manage available services.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                >
                    Add Service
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
                            xs: "1fr",
                            sm: "repeat(3, 1fr)"
                        },
                        gap: 3,
                        mb: 4
                    }}
                >
                    {[
                        {
                            title: "Total Services",
                            value: services.length,
                            color: "#2563EB"
                        },
                        {
                            title: "Active Services",
                            value: activeServices,
                            color: "#16A34A"
                        },
                        {
                            title: "Inactive Services",
                            value: inactiveServices,
                            color: "#DC2626"
                        }
                    ].map((stat) => (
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
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", sm: "center" }}
                    spacing={2}
                    sx={{ mb: 3 }}
                >
                    <Typography variant="h5">
                        All Services
                    </Typography>

                    <TextField
                        placeholder="Search services..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        size="small"
                        sx={{ width: { xs: "100%", sm: 320 } }}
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
                </Stack>

                {loading ? (
                    <Box sx={{ textAlign: "center", py: 6 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <TableContainer>
                        <Table sx={{ minWidth: 850 }}>
                            <TableHead>
                                <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                                    <TableCell>Service</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell>Price</TableCell>
                                    <TableCell>Duration</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="center">
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {filteredServices.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            align="center"
                                            sx={{ py: 6 }}
                                        >
                                            <MedicalServicesOutlinedIcon
                                                color="primary"
                                                sx={{ fontSize: 55, mb: 1 }}
                                            />

                                            <Typography>
                                                No Services Found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredServices.map((service) => (
                                        <TableRow key={service._id} hover>
                                            <TableCell>
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={2}
                                                >
                                                    {service.image ? (
                                                        <Box
                                                            component="img"
                                                            src={service.image}
                                                            alt={service.name}
                                                            sx={{
                                                                width: 60,
                                                                height: 60,
                                                                borderRadius: 2,
                                                                objectFit: "cover"
                                                            }}
                                                        />
                                                    ) : (
                                                        <Box
                                                            sx={{
                                                                width: 60,
                                                                height: 60,
                                                                borderRadius: 2,
                                                                bgcolor: "#EFF6FF",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                justifyContent: "center"
                                                            }}
                                                        >
                                                            <MedicalServicesOutlinedIcon
                                                                color="primary"
                                                            />
                                                        </Box>
                                                    )}

                                                    <Typography fontWeight={600}>
                                                        {service.name}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>

                                            <TableCell>
                                                {service.category}
                                            </TableCell>

                                            <TableCell>
                                                {service.price} JOD
                                            </TableCell>

                                            <TableCell>
                                                {service.duration} min
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={
                                                        service.isActive
                                                            ? "Active"
                                                            : "Inactive"
                                                    }
                                                    color={
                                                        service.isActive
                                                            ? "success"
                                                            : "default"
                                                    }
                                                    size="small"
                                                />
                                            </TableCell>

                                            <TableCell align="center">
                                                <Tooltip title="Edit Service">
                                                    <IconButton
                                                        color="primary"
                                                        onClick={() =>
                                                            handleEdit(service)
                                                        }
                                                    >
                                                        <EditOutlinedIcon />
                                                    </IconButton>
                                                </Tooltip>

                                                <Tooltip title="Delete Service">
                                                    <IconButton
                                                        color="error"
                                                        onClick={() =>
                                                            setSelectedService(service)
                                                        }
                                                    >
                                                        <DeleteOutlineIcon />
                                                    </IconButton>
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
                open={open}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
            >
                <Box component="form" onSubmit={handleSubmit}>
                    <DialogTitle>
                        {editingId ? "Edit Service" : "Add New Service"}
                    </DialogTitle>

                    <DialogContent dividers>
                        {formError && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {formError}
                            </Alert>
                        )}

                        <Stack spacing={3}>
                            <TextField
                                label="Service Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <TextField
                                label="Description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                multiline
                                rows={3}
                                required
                            />

                            <TextField
                                label="Category"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                required
                            />

                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={2}
                            >
                                <TextField
                                    label="Price (JOD)"
                                    name="price"
                                    type="number"
                                    value={form.price}
                                    onChange={handleChange}
                                    required
                                    slotProps={{
                                        htmlInput: {
                                            min: 0,
                                            step: "0.01"
                                        }
                                    }}
                                />

                                <TextField
                                    label="Duration (Minutes)"
                                    name="duration"
                                    type="number"
                                    value={form.duration}
                                    onChange={handleChange}
                                    required
                                    slotProps={{
                                        htmlInput: {
                                            min: 1,
                                            max: 1440,
                                            step: 1
                                        }
                                    }}
                                />
                            </Stack>

                            <TextField
                                label="Image URL"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                            />

                            {editingId && (
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={form.isActive}
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    isActive: e.target.checked
                                                }))
                                            }
                                        />
                                    }
                                    label="Active Service"
                                />
                            )}
                        </Stack>
                    </DialogContent>

                    <DialogActions sx={{ p: 2 }}>
                        <Button
                            onClick={handleClose}
                            disabled={saving}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Service"
                                    : "Add Service"}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>

            <Dialog
                open={Boolean(selectedService)}
                onClose={() => {
                    if (!deleting) setSelectedService(null);
                }}
            >
                <DialogTitle>Delete Service</DialogTitle>

                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete{" "}
                        {selectedService?.name}?
                        This action cannot be undone.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button
                        disabled={deleting}
                        onClick={() => setSelectedService(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        disabled={deleting}
                        onClick={handleDelete}
                    >
                        {deleting ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={Boolean(deleteError || success)}
                autoHideDuration={deleteError ? 8000 : 4000}
                onClose={() => {
                    setSuccess("");
                    setDeleteError("");
                }}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "center"
                }}
            >
                <Alert
                    severity={deleteError ? "error" : "success"}
                    variant="filled"
                    onClose={() => {
                        setSuccess("");
                        setDeleteError("");
                    }}
                >
                    {deleteError || success}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default AdminServices;
