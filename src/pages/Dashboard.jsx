import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchEmployees } from '../features/employees/employeeSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { employees, loading, error } = useSelector((state) => state.employees);

  // Fetch employees if they haven't been fetched yet
  useEffect(() => {
    if (employees.length === 0 && !loading && !error) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, employees.length, loading, error]);

  return (
    <div className="dashboard-container page-layout">
      <header className="page-header">
        <h1>Welcome, <span className="highlight-text">{user}</span>!</h1>
        <p>Here's an overview of your organization.</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-details">
            <h3>Total Employees</h3>
            {loading ? (
              <p className="stat-value loading">...</p>
            ) : (
              <p className="stat-value">{employees.length}</p>
            )}
          </div>
        </div>
        
        {/* We can add more stat cards here later */}
        <div className="stat-card">
          <div className="stat-icon">🏢</div>
          <div className="stat-details">
            <h3>Departments</h3>
            <p className="stat-value">4</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/employees" className="primary-btn lg-btn">
          Manage Employees ➔
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;