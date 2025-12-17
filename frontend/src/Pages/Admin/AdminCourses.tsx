import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, TablePagination 
} from '@mui/material';
import { MdDelete, MdAdd, MdEdit } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';
import toast from 'react-hot-toast';
import ConfirmationModal from '../../components/ConfirmationModal';

interface Course {
  _id: string;
  title: string;
  price: string;
  period: string;
  numberOfSessions: string;
  imageURL: string;
}

const AdminCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    period: '',
    numberOfSessions: '',
    imageURL: ''
  });

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/course'); // /api/course
      if (response.data.success) {
        setCourses(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching courses", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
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
      await api.delete(`/course/${deleteId}`);
      toast.success("Course deleted successfully");
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course", error);
      toast.error("Failed to delete course");
      setLoading(false);
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleEdit = (course: Course) => {
    setEditId(course._id);
    setFormData({
        title: course.title,
        price: course.price,
        period: course.period,
        numberOfSessions: course.numberOfSessions,
        imageURL: course.imageURL
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ title: '', price: '', period: '', numberOfSessions: '', imageURL: '' });
    setImageFile(null);
  };

  const handleSubmit = async () => {
    try {
        setLoading(true);
        const data = new FormData();
        data.append("title", formData.title);
        data.append("price", formData.price);
        data.append("period", formData.period);
        data.append("numberOfSessions", formData.numberOfSessions);
        if (imageFile) {
            data.append("image", imageFile);
        }

        let response;
        if (editId) {
             response = await api.put(`/course/${editId}`, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        } else {
             response = await api.post('/course/create', data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        }

        if(response.data.success) {
            toast.success(editId ? "Course updated successfully" : "Course added successfully");
            handleClose();
            fetchCourses();
        }
    } catch (error) {
        console.error("Error adding course", error);
        toast.error(editId ? "Failed to update course" : "Failed to add course");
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
        <Typography variant="h4">Manage Courses</Typography>
        <Button variant="contained" startIcon={<MdAdd />} onClick={() => setOpen(true)}>
          Add Course
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Period</TableCell>
              <TableCell>Sessions</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6}>Loading...</TableCell></TableRow>
            ) : courses
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((course) => (
              <TableRow key={course._id}>
                <TableCell>
                  <img src={course.imageURL} alt={course.title} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                </TableCell>
                <TableCell>{course.title}</TableCell>
                <TableCell>{course.price}</TableCell>
                <TableCell>{course.period}</TableCell>
                <TableCell>{course.numberOfSessions}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(course)}><MdEdit /></IconButton>
                  <IconButton color="error" onClick={() => handleDeleteClick(course._id)}><MdDelete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={courses.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Add/Edit Course Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editId ? "Edit Course" : "Add New Course"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
            <TextField label="Title" name="title" value={formData.title} onChange={handleChange} fullWidth />
            <TextField label="Price" name="price" value={formData.price} onChange={handleChange} fullWidth />
            <TextField label="Period" name="period" value={formData.period} onChange={handleChange} fullWidth />
            <TextField label="Sessions" name="numberOfSessions" value={formData.numberOfSessions} onChange={handleChange} fullWidth />
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="raised-button-file-course"
              type="file"
              name="image"
              onChange={handleChange}
            />
            <label htmlFor="raised-button-file-course">
              <Button variant="outlined" component="span" fullWidth>
                {imageFile ? imageFile.name : (editId ? "Change Image (Optional)" : "Upload Image")}
              </Button>
            </label>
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
        title="Delete Course"
        message="Are you sure you want to delete this course? This action cannot be undone."
      />
      </Box>
    </div>
  );
};

export default AdminCourses;
