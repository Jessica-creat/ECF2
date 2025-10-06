import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllEmployees, deleteEmployee } from '../services/employeeService';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, TablePagination, TextField, Box, CircularProgress,
  Snackbar, Alert, IconButton, Tooltip, Typography
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [loading, setLoading] = useState(false);
  const [deletingEmployeeId, setDeletingEmployeeId] = useState(null);

  // Charger les données des employés
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getAllEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Erreur lors du chargement des employés:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    setDeletingEmployeeId(id);
    try {
      await deleteEmployee(id);
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
    setDeletingEmployeeId(null);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const filteredEmployees = employees.filter(employee =>
    employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Employés
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          component={Link}
          to="/add-employee"
          sx={{ backgroundColor: '#3f51b5' }}
        >
          AJOUTER EMPLOYÉ
        </Button>
      </Box>

    
      <TextField
        fullWidth
        placeholder="Rechercher un employé..."
        value={searchTerm}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
        }}
        sx={{ mb: 3, maxWidth: 400 }}
      />

     
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Prénom</strong></TableCell>
              <TableCell><strong>Nom</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>{employee.firstName}</TableCell>
                  <TableCell>{employee.lastName}</TableCell>
                  <TableCell>{employee.email}</TableCell>
                  <TableCell>
                    <Tooltip title="Modifier">
                      <IconButton
                        component={Link}
                        to={`/edit-employee/${employee.id}`}
                        color="primary"
                        sx={{ mr: 1 }}
                      >
                        <Edit />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(employee.id)}
                        disabled={deletingEmployeeId === employee.id}
                      >
                        {deletingEmployeeId === employee.id ? <CircularProgress size={24} /> : <Delete />}
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredEmployees.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
        labelRowsPerPage="Lignes par page:"
      />
    </Box>
  );
};

export default EmployeeList;
