import React, { useEffect } from "react";
import { logout } from "../../Services/userService";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  let navigate = useNavigate();

  useEffect(() => {
    let handleLogout = async () => {
      try {
        let confirmLogout = window.confirm("Are you sure you want to log out?");
        if (confirmLogout) {
          await logout();
          window.location = "/";
        } else {
          navigate(-1);
        }
      } catch (error) {
        console.error("Logout failed:", error);
        alert("Failed to log out. Please try again.");
        navigate(-1);
      }
    };

    handleLogout();
  }, [navigate]);
  return null;
};

export default Logout;
