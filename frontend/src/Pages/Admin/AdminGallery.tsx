import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Avatar, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, TablePagination
} from '@mui/material';
import { MdDelete, MdAdd, MdEdit } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';
import toast from 'react-hot-toast';
import ConfirmationModal from '../../components/ConfirmationModal';

interface GalleryItem {
  _id: string;
  imageUrl: string;
  imageAlt?: string;
}

const AdminGallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    imageUrl: '',
    imageAlt: '',
  });

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const response = await api.get('/gallery');
      if (response.data.success) {
        setItems(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching gallery", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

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

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      setLoading(true);
      await api.delete(`/gallery/${deleteId}`);
      toast.success("Image deleted successfully");
      fetchGallery();
    } catch (error) {
      toast.error("Failed to delete image");
      setLoading(false);
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleEdit = (item: GalleryItem) => {
    setEditId(item._id);
    setFormData({
        imageAlt: item.imageAlt || '',
        imageUrl: item.imageUrl
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ imageUrl: '', imageAlt: '' });
    setImageFile(null);
  };

  const handleSubmit = async () => {
    try {
        setLoading(true);
        const data = new FormData();
        data.append("imageAlt", formData.imageAlt);
        if (imageFile) {
            data.append("image", imageFile);
        }

        let response;
        if (editId) {
             response = await api.put(`/gallery/${editId}`, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        } else {
             if (!imageFile) {
                toast.error("Please select an image");
                setLoading(false);
                return;
            }
            response = await api.post('/gallery/create', data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        }

        if(response.data.success) {
            toast.success(editId ? "Image updated successfully" : "Image added successfully");
            handleClose();
            fetchGallery();
        }
    } catch (error) {
        console.error(error);
        toast.error(editId ? "Failed to update image" : "Failed to add image");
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Manage Gallery</Typography>
        <Button variant="contained" startIcon={<MdAdd />} onClick={() => setOpen(true)}>Add Image</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Alt Text</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={3}>Loading...</TableCell></TableRow>
            ) : items
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((item) => (
              <TableRow key={item._id}>
                <TableCell>
                  <Avatar src={item.imageUrl} variant="rounded" sx={{ width: 60, height: 60 }} />
                </TableCell>
                <TableCell>{item.imageAlt || "No description"}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(item)}><MdEdit /></IconButton>
                  <IconButton color="error" onClick={() => handleDeleteClick(item._id)}><MdDelete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={items.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Add/Edit Gallery Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editId ? "Edit Image" : "Add New Image"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="raised-button-file-gallery"
              type="file"
              name="image"
              onChange={handleChange}
            />
            <label htmlFor="raised-button-file-gallery">
              <Button variant="outlined" component="span" fullWidth>
                {imageFile ? imageFile.name : (editId ? "Change Image (Optional)" : "Upload Image")}
              </Button>
            </label>
            <TextField label="Alt Text (Optional)" name="imageAlt" value={formData.imageAlt} onChange={handleChange} fullWidth />
        </DialogContent>
        <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">{editId ? "Update" : "Add"}</Button>
        </DialogActions>
      </Dialog>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Delete Image"
        message="Are you sure you want to delete this image? This action cannot be undone."
      />
      </Box>
    </div>
  );
};

export default AdminGallery;
