import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { MdDelete, MdEdit } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';
import toast from 'react-hot-toast';
import ConfirmationModal from '../../components/ConfirmationModal';

const AdminEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalEnrollments, setTotalEnrollments] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<any>(null);
  const [newStatus, setNewStatus] = useState('');

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchEnrollments();
  }, [page, rowsPerPage]);

  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/enrollment/all?page=${page + 1}&limit=${rowsPerPage}`);
      if (response.data.success) {
        setEnrollments(response.data.data);
        setTotalEnrollments(response.data.pagination.total);
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error);
      toast.error("Failed to fetch enrollments");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleEditClick = (enrollment: any) => {
    setSelectedEnrollment(enrollment);
    setNewStatus(enrollment.status);
    setEditDialogOpen(true);
  };

  const handleUpdateStatus = async () => {
    if (!selectedEnrollment) return;

    try {
      const response = await api.patch(`/enrollment/${selectedEnrollment._id}/status`, {
        status: newStatus
      });

      if (response.data.success) {
        toast.success("Enrollment status updated");
        fetchEnrollments();
        setEditDialogOpen(false);
      }
    } catch (error) {
      console.error('Error updating enrollment status:', error);
      toast.error("Failed to update status");
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      const response = await api.delete(`/enrollment/${deleteId}`);
      if (response.data.success) {
        toast.success("Enrollment deleted successfully");
        fetchEnrollments();
      }
    } catch (error) {
      console.error('Error deleting enrollment:', error);
      toast.error("Failed to delete enrollment");
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'enrolled':
        return 'primary';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4">
      <Box>
        <Loading open={loading} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, alignItems: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Manage Enrollments
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Total: {totalEnrollments} enrollments
          </Typography>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Student Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Course</strong></TableCell>
                <TableCell><strong>Price</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Enrolled Date</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enrollments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                      No enrollments found
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                enrollments.map((enrollment: any) => (
                  <TableRow key={enrollment._id} hover>
                    <TableCell>{enrollment.userId?.name || 'N/A'}</TableCell>
                    <TableCell>{enrollment.userId?.email || 'N/A'}</TableCell>
                    <TableCell>{enrollment.userId?.phone || 'N/A'}</TableCell>
                    <TableCell>{enrollment.courseId?.title || 'N/A'}</TableCell>
                    <TableCell>Rs. {enrollment.courseId?.price || 0}</TableCell>
                    <TableCell>
                      <Chip 
                        label={enrollment.status} 
                        color={getStatusColor(enrollment.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{formatDate(enrollment.enrollmentDate || enrollment.createdAt)}</TableCell>
                    <TableCell align="center">
                      <IconButton 
                        color="primary" 
                        size="small"
                        onClick={() => handleEditClick(enrollment)}
                        title="Edit Status"
                      >
                        <MdEdit />
                      </IconButton>
                      <IconButton 
                        color="error" 
                        size="small"
                        onClick={() => handleDeleteClick(enrollment._id)}
                        title="Delete"
                      >
                        <MdDelete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={totalEnrollments}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>

        {/* Edit Status Dialog */}
        <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
          <DialogTitle>Update Enrollment Status</DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2, minWidth: 300 }}>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Student: <strong>{selectedEnrollment?.userId?.name}</strong>
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                Course: <strong>{selectedEnrollment?.courseId?.title}</strong>
              </Typography>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={newStatus}
                  label="Status"
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <MenuItem value="enrolled">Enrolled</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateStatus} variant="contained">
              Update
            </Button>
          </DialogActions>
        </Dialog>

        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
          title="Delete Enrollment"
          message="Are you sure you want to delete this enrollment? This action cannot be undone."
        />
      </Box>
    </div>
  );
};

export default AdminEnrollments;
