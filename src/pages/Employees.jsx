import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEmployees, addEmployee, editEmployee, deleteEmployee } from '../features/employees/employeeSlice';

const Employees = () => {
  const dispatch = useDispatch();
  const { employees, loading, error } = useSelector((state) => state.employees);
  
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for Add/Edit Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', email: '', phone: '' });

  // Fetch employees initially if empty
  useEffect(() => {
    if (employees.length === 0 && !loading && !error) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, employees.length, loading, error]);

  // Handle Input Change for Form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open Modal for Adding
  const handleAddClick = () => {
    setIsEditing(false);
    setFormData({ id: Date.now(), name: '', email: '', phone: '' });
    setIsModalOpen(true);
  };

  // Open Modal for Editing
  const handleEditClick = (employee) => {
    setIsEditing(true);
    setFormData(employee);
    setIsModalOpen(true);
  };

  // Handle Form Submission (Add or Edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      dispatch(editEmployee(formData));
    } else {
      // Ensure we have a unique ID, Date.now() used for simplicity in frontend
      dispatch(addEmployee({ ...formData, id: Date.now() }));
    }
    setIsModalOpen(false);
  };

  // Handle Delete
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      dispatch(deleteEmployee(id));
    }
  };

  // Filter Employees based on Search Term
  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="employees-container page-layout">
      <header className="page-header flex-between">
        <div>
          <h1>Employee Management</h1>
          <p>View, add, update, and remove employees.</p>
        </div>
        <button className="primary-btn" onClick={handleAddClick}>
          + Add Employee
        </button>
      </header>

      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {loading && <div className="loading-spinner">Loading employees...</div>}
      {error && <div className="error-msg">Error: {error}</div>}

      {!loading && !error && (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map(emp => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td className="font-medium">{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td className="actions-cell">
                      <button className="icon-btn edit" onClick={() => handleEditClick(emp)}>✎ Edit</button>
                      <button className="icon-btn delete" onClick={() => handleDelete(emp.id)}>🗑 Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center empty-state">No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Simple Modal for Add/Edit */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{isEditing ? 'Edit Employee' : 'Add New Employee'}</h2>
            <form onSubmit={handleSubmit} className="employee-form">
              <div className="input-group">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="input-group">
                <label>Phone</label>
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="primary-btn">{isEditing ? 'Update' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;