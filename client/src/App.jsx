import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Users from './users'
import CreateUser from './createuser' 
import UpdateUser from './updateuser'
import Signup from './Signup' // Nayi file import karein
import Login from './Login'   // Nayi file import karein

function App() {
  
  // Logic: Agar localStorage mein token hai toh hi page dikhega
  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      <div className="App"> 
        <Routes>
          {/* Public Routes - Inke liye login zaroori nahi */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes - Inke liye login zaroori hai */}
          <Route path="/" element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          } />
          
          <Route path="/create" element={
            <ProtectedRoute>
              <CreateUser />
            </ProtectedRoute>
          } />
          
          <Route path="/update/:id" element={
            <ProtectedRoute>
              <UpdateUser />
            </ProtectedRoute>
          } />
          
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App