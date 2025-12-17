import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  Box, Typography, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Chip, Switch, FormControlLabel,
  TextField, InputAdornment, Button, Dialog, DialogTitle, 
  DialogContent, DialogContentText, DialogActions, TablePagination
} from '@mui/material';
import { MdSearch, MdAdminPanelSettings, MdPerson } from 'react-icons/md';
import api from '../../utils/axios';
import Loading from '../../components/Loading/Loading';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isVerified: boolean;
}

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Dialog State
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ id: string, role: string } | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/auth/users');
      if (response.data.success) {
        // Filter out current user
        const storedUser = localStorage.getItem('user');
        const currentUser = storedUser ? JSON.parse(storedUser) : null;
        
        const allUsers = response.data.data;
        const validUsers = currentUser 
          ? allUsers.filter((u: User) => u._id !== currentUser.id) 
          : allUsers;

        setUsers(validUsers);
        setFilteredUsers(validUsers);
      }
    } catch (error) {
      console.error("Error fetching users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const results = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
    setPage(0); // Reset to first page on search
  }, [searchTerm, users]);

  const initiateRoleChange = (userId: string, currentRole: string) => {
    setSelectedUser({ id: userId, role: currentRole });
    setOpenDialog(true);
  };

  const confirmRoleChange = async () => {
    if (!selectedUser) return;
    
    const newRole = selectedUser.role === 'admin' ? 'user' : 'admin';
    setOpenDialog(false);

    try {
      setLoading(true);
      await api.put(`/auth/update-role/${selectedUser.id}`, { role: newRole });
      fetchUsers();
    } catch (error) {
      toast.error("Failed to update role");
      setLoading(false);
    } finally {
      setSelectedUser(null);
    }
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4">
      <Box>
      <Loading open={loading} />
      
      {/* Header & Search */}
      <Box sx={{ mb: 5, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 2 }}>
        <Box>
           <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1, fontSize: { xs: '2rem', md: '3rem' } }}>
             Manage Users
           </Typography>
           <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
             Overview of all registered users and permissions.
           </Typography>
        </Box>
        <TextField
            placeholder="Search users..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MdSearch size={24} color="gray" />
                </InputAdornment>
              ),
              sx: { borderRadius: 3, bgcolor: 'background.paper', width: { xs: '100%', md: 300 } }
            }}
        />
      </Box>

      {/* Users Table */}
      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', py: 3, pl: 4 }}>User Details</TableCell>
                <TableCell sx={{ fontWeight: 'bold', py: 3 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold', py: 3 }}>Current Role</TableCell>
                <TableCell sx={{ fontWeight: 'bold', py: 3, pr: 4, textAlign: 'right' }}>Admin Access</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user) => (
                <TableRow key={user._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell sx={{ py: 3, pl: 4 }}>
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{user.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={user.isVerified ? "Verified" : "Pending"} 
                      color={user.isVerified ? "success" : "warning"} 
                      size="small" 
                      variant="outlined" 
                      sx={{ borderRadius: 2 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      icon={user.role === 'admin' ? <MdAdminPanelSettings /> : <MdPerson />}
                      label={user.role.toUpperCase()} 
                      color={user.role === 'admin' ? "primary" : "default"} 
                      variant={user.role === 'admin' ? "filled" : "outlined"}
                      sx={{ borderRadius: 2, fontWeight: 600, px: 1 }}
                    />
                  </TableCell>
                  <TableCell sx={{ pr: 4, textAlign: 'right' }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={user.role === 'admin'}
                          onChange={() => initiateRoleChange(user._id, user.role)}
                          color="primary"
                        />
                      }
                      label={user.role === 'admin' ? "Enabled" : "Disabled"}
                      labelPlacement="start"
                      sx={{ ml: 0 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {filteredUsers.length === 0 && (
                  <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                          <Typography color="text.secondary">No users found matching "{searchTerm}"</Typography>
                      </TableCell>
                  </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Confirmation Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Change User Permission?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to change the role for this user? 
            {selectedUser?.role === 'admin' 
                ? " Removing admin access will restrict their ability to manage the dashboard."
                : " Granting admin access will allow them to fully manage the website content."
            }
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit" sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button onClick={confirmRoleChange} variant="contained" color="primary" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold', px: 3 }}>
            Confirm Change
          </Button>
        </DialogActions>
      </Dialog>
      </Box>
    </div>
  );
};
export default AdminUsers;
