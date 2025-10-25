import { createContext, useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
export const AuthContext = createContext();

const Backend_URL = import.meta.env.VITE_BACKEND_URL;
 export const AuthProvider = ({ children }) => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [LoginformData, setLoginFormData] = useState({ email: "", password: "" });
  const [alert, setAlert] = useState({ show: false, message: "", type: "info" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(() => {
    const storedUser = localStorage.getItem("userInfo");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    if (userInfo) localStorage.setItem("userInfo", JSON.stringify(userInfo));
    else localStorage.removeItem("userInfo");
  }, [userInfo]);

  
  const handleRegistration = async () => {
    setLoading(true);
    setAlert({ show: false, message: "", type: "info" });

    if (formData.password !== formData.confirmPassword) {
      setAlert({ show: true, message: "Passwords do not match!", type: "error" });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${Backend_URL}/api/user-register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAlert({ show: true, message: data.message || "Registration failed!", type: "error" });
      } else {
        setAlert({ show: true, message: "Registration successful! Please verify your email.", type: "success" });
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });
        return true
        
      }
    } catch (err) {
      setAlert({ show: true, message: "Something went wrong! Please try again.", type: "error" });
    }

    setLoading(false);
  };

 const HandleVerification = async (email, code) => {
  try {
    //console.log(code, email);

    const res = await fetch(`${Backend_URL}/api/verify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    const data = await res.json();
    //console.log(data.message);

    if (!res.ok) {
      setAlert({
        show: true,
        message: data.message || "Verification failed!",
        type: "error",
      });
      return false;
    } else {
      setAlert({
        show: true,
        message: data.message || "Verification successful!",
        type: "success",
      });
      return true;
    }
  } catch (err) {
    setAlert({
      show: true,
      message: "Something went wrong! Please try again.",
      type: "error",
    });
    return false;
  }
};



// handle login 

 const HandleLogin = async () => {
  try {
   
    const res = await fetch(`${Backend_URL}/api/user-login`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        email:LoginformData.email, 
        password:LoginformData.password }),
    });

    const data = await res.json();
    //console.log(data.message);

    if (!res.ok) {
      setAlert({
        show: true,
        message: data.message || "login failed!",
        type: "error",
      });
      return false;
    } else {
      setAlert({
        show: true,
        message: data.message || "Login successful!",
        type: "success",
      });
      // //console.log('user data' , data.user);
      setUserInfo(data.user)
      return true;
    }
  } catch (err) {
    setAlert({
      show: true,
      message: "Something went wrong! Please try again.",
      type: "error",
    });
    return false;
  }
};
const HandleLogout = async () => {
  try {
    const res = await fetch(`${Backend_URL}/api/logout`, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) {
      const data = await res.json();
      setAlert({
        show: true,
        message: data.message || "Logout failed",
        type: "error",
      });
      return false;
    } else {
      setUserInfo(null);
      localStorage.removeItem("userInfo"); 
      setAlert({
        show: true,
        message: "Logged out successfully",
        type: "success",
      });
       navigate("/login");
      return true;
    }
  } catch (err) {
    setAlert({
      show: true,
      message: "Something went wrong during logout!",
      type: "error",
    });
    return false;
  }
};

  return (
    <AuthContext.Provider
      value={{
        formData,
        setFormData,
        handleRegistration,
        alert,
        setAlert,
        loading,
LoginformData, setLoginFormData,
        HandleVerification,setLoading,HandleLogin,

        userInfo,HandleLogout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
