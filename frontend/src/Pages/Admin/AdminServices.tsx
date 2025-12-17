import React, { useState, useEffect } from 'react';
import { 
  DialogActions, TextField, TablePagination,
  Box,
  Typography,
  Button,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent
} from '@mui/material';
import { MdDelete, MdAdd, MdEdit } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';
import toast from 'react-hot-toast';
import ConfirmationModal from '../../components/ConfirmationModal';

interface Service {
  _id: string;
  name: string;
  price: string;
  desc: string;
  imageURL: string;
}

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    desc: '',
    imageURL: '' 
  });

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services'); 
      if (response.data.success) {
        setServices(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching services", error);
    } finally {
      setLoading(false);
    }
  };

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    
    try {
      setLoading(true);
      await api.delete(`/services/${deleteId}`);
      toast.success("Service deleted successfully");
      fetchServices();
    } catch (error) {
      toast.error("Failed to delete service");
      setLoading(false);
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleEdit = (service: Service) => {
    setEditId(service._id);
    setFormData({
        name: service.name,
        price: service.price,
        desc: service.desc,
        imageURL: service.imageURL
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ name: '', price: '', desc: '', imageURL: '' });
    setImageFile(null);
  };

  const handleSubmit = async () => {
    try {
        setLoading(true);
        const data = new FormData();
        data.append("name", formData.name);
        data.append("price", formData.price);
        data.append("desc", formData.desc);
        if (imageFile) {
            data.append("image", imageFile);
        }

        let response;
        if (editId) {
            response = await api.put(`/services/${editId}`, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        } else {
            response = await api.post('/services/create', data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        }

        if(response.data.success) {
            toast.success(editId ? "Service updated successfully" : "Service added successfully");
            handleClose();
            fetchServices();
        }
    } catch (error) {
        console.error(error);
        toast.error(editId ? "Failed to update service" : "Failed to add service");
        setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === 'image') {
        setImageFile(e.target.files?.[0] || null);
    } else {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4">
      <Box>
      <Loading open={loading} />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Manage Services</Typography>
        <Button 
            variant="contained" 
            startIcon={<MdAdd />} 
            onClick={() => setOpen(true)}
            sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
        >
          Add Service
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5}>Loading...</TableCell></TableRow>
            ) : services
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((service) => (
              <TableRow key={service._id}>
                <TableCell>
                  <img src={service.imageURL} alt={service.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                </TableCell>
                <TableCell>{service.name}</TableCell>
                <TableCell>{service.price}</TableCell>
                <TableCell>{service.desc.substring(0, 50)}...</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(service)}><MdEdit /></IconButton>
                  <IconButton color="error" onClick={() => handleDeleteClick(service._id)}><MdDelete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={services.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Add/Edit Service Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editId ? "Edit Service" : "Add New Service"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
            <TextField label="Name" name="name" value={formData.name} onChange={handleChange} fullWidth />
            <TextField label="Price" name="price" value={formData.price} onChange={handleChange} fullWidth />
            <TextField label="Description" name="desc" multiline rows={3} value={formData.desc} onChange={handleChange} fullWidth />
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="raised-button-file"
              type="file"
              name="image"
              onChange={handleChange}
            />
            <label htmlFor="raised-button-file">
              <Button 
                variant="contained" 
                color="secondary" 
                component="span" 
                fullWidth
                sx={{ borderRadius: 2, height: 50, textTransform: 'none' }}
              >
                {imageFile ? imageFile.name : (editId ? "Change Image (Optional)" : "Upload Image")}
              </Button>
            </label>
        </DialogContent>
        <DialogActions>
            <Button onClick={handleClose} sx={{ color: 'text.secondary' }}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained" sx={{ borderRadius: 2 }}>
                {editId ? "Update" : "Add"}
            </Button>
        </DialogActions>
      </Dialog>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Delete Service"
        message="Are you sure you want to delete this service? This action cannot be undone."
      />
      </Box>
    </div>
  );
};

export default AdminServices;
