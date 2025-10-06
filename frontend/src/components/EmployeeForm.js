import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addEmployee, getEmployeeById, updateEmployee } from '../services/employeeService';
import { getAllDepartments } from '../services/departmentService';
import {
  TextField, Button, CircularProgress, Box, Typography,
  FormControl, InputLabel, Select, MenuItem, Card, CardContent
} from '@mui/material';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    departmentId: ''
  });
  const [departments, setDepartments] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const deptData = await getAllDepartments();
        console.log(' Départements chargés:', deptData);
        setDepartments(deptData);

        if (id) {
          const employeeData = await getEmployeeById(id);
          setFormData({
            firstName: employeeData.firstName || '',
            lastName: employeeData.lastName || '',
            email: employeeData.email || '',
            age: employeeData.age || '',
            departmentId: employeeData.department?.id || ''
          });
        }
      } catch (error) {
        console.error(' Erreur lors du chargement des données:', error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDepartmentChange = (event) => {
    const value = event.target.value;
    console.log('Sélection département:', value);
    setFormData(prev => ({
      ...prev,
      departmentId: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(' Données soumises:', formData);
    
    if (!formData.departmentId) {
      alert('Veuillez sélectionner un département');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const employeeData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        age: parseInt(formData.age),
        department: { id: parseInt(formData.departmentId) }
      };

      console.log('Données envoyées à l\'API:', employeeData);

      if (id) {
        await updateEmployee(id, employeeData);
      } else {
        await addEmployee(employeeData);
      }
      navigate('/employees');
    } catch (error) {
      console.error(' Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde: ' + error.message);
    }
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
      <Card sx={{ width: '100%', maxWidth: 600 }}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            {id ? 'Modifier Employé' : 'Ajouter Employé'}
          </Typography>
          
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Prénom *"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Nom *"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Email *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Âge *"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleInputChange}
              required
              sx={{ mb: 2 }}
            />
            
    
<FormControl fullWidth required sx={{ mb: 3 }}>
  <InputLabel shrink htmlFor="department-native-select">
    Département *
  </InputLabel>
  <select
    id="department-native-select"
    value={formData.departmentId}
    onChange={handleDepartmentChange}
    style={{
      marginTop: '16px',
      padding: '16.5px 14px',
      border: '1px solid #c4c4c4',
      borderRadius: '4px',
      fontSize: '16px',
      width: '100%',
      height: '56px',
      backgroundColor: 'white'
    }}
    required
  >
    <option value="">Sélectionner un département</option>
    {departments.map((dept) => (
      <option key={dept.id} value={dept.id}>
        {dept.name}
      </option>
    ))}
  </select>
</FormControl> 
            
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={isSubmitting}
              size="large"
            >
              {isSubmitting ? <CircularProgress size={24} /> : 'SAUVEGARDER'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EmployeeForm;