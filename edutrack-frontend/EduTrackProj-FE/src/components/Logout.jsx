import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();   // clear storage
    navigate("/login");     // safe redirect
  }, [navigate]);

  return null; // nothing to render
};

export default Logout;
