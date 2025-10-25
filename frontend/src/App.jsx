import { useState } from 'react'
import Register from './components/Registeration'
import Login from './components/login'
import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import Alert from "./components/Alert";
import { AuthContext } from './context/Authcontext';
import EmailVerification from './components/emailverification';
import Dashboard from './components/dashboard';

function App() {
 
 const { alert, setAlert } = useContext(AuthContext);

  return (
   <>

    {alert.show && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ ...alert, show: false })}
        />
      )}
 <Routes>

<Route path="/" element={<Dashboard />} />
<Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
   <Route path="/verify-email" element={<EmailVerification />} />
 </Routes>
   </>
  )
}

export default App
