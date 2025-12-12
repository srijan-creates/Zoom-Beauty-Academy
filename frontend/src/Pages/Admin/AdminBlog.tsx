import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, TablePagination 
} from '@mui/material';
import { MdDelete, MdAdd, MdEdit } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';

interface BlogPost {
  _id: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
}

const AdminBlog = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: ''
  });

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/blog');
      if (response.data.success) {
        setBlogs(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this post?")) {
      try {
        setLoading(true);
        await api.delete(`/blog/${id}`);
        fetchBlogs();
      } catch (error) {
        alert("Failed to delete post");
        setLoading(false);
      }
    }
  };

  const handleEdit = (blog: BlogPost) => {
    setEditId(blog._id);
    setFormData({
        title: blog.title,
        description: blog.description,
        image: blog.image
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setFormData({ title: '', description: '', image: '' });
    setImageFile(null);
  };

  const handleSubmit = async () => {
    try {
        setLoading(true);
        const data = new FormData();
        data.append("title", formData.title);
        data.append("description", formData.description);
        if (imageFile) {
            data.append("image", imageFile);
        }

        let response;
        if (editId) {
            response = await api.put(`/blog/${editId}`, data, {
                 headers: { "Content-Type": "multipart/form-data" }
            });
        } else {
            response = await api.post('/blog/create', data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
        }

        if(response.data.success) {
            handleClose();
            fetchBlogs();
        }
    } catch (error) {
        console.error(error);
        alert(editId ? "Failed to update post" : "Failed to add post");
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
        <Typography variant="h4">Manage Blog</Typography>
        <Button variant="contained" startIcon={<MdAdd />} onClick={() => setOpen(true)}>
          Add Post
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4}>Loading...</TableCell></TableRow>
            ) : blogs
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((blog) => (
              <TableRow key={blog._id}>
                <TableCell>
                  <img src={blog.image} alt={blog.title} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                </TableCell>
                <TableCell>{blog.title}</TableCell>
                <TableCell>{blog.description.substring(0, 50)}...</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(blog)}><MdEdit /></IconButton>
                  <IconButton color="error" onClick={() => handleDelete(blog._id)}><MdDelete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={blogs.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Add/Edit Blog Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editId ? "Edit Blog Post" : "Add New Post"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
            <TextField label="Title" name="title" value={formData.title} onChange={handleChange} fullWidth />
            <TextField 
                label="Description" 
                name="description" 
                multiline 
                rows={6} 
                value={formData.description} 
                onChange={handleChange} 
                fullWidth 
            />
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="raised-button-file-blog"
              type="file"
              name="image"
              onChange={handleChange}
            />
            <label htmlFor="raised-button-file-blog">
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
      </Box>
    </div>
  );
};

export default AdminBlog;
