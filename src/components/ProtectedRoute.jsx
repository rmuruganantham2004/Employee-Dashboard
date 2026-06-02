import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Access isLoggedIn state from Redux store
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  // If user is not logged in, redirect them to the Login page
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  // If logged in, render the child routes (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;