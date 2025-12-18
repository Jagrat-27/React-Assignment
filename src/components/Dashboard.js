import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, updateUser, logout } from "../services/authService";

function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");

  const handleUpdate = () => {
    updateUser({ ...user, name, email });
    setMessage("Account updated successfully");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h3>My Account</h3>

        {message && <div className="alert alert-success">{message}</div>}

        <input
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary me-2" onClick={handleUpdate}>
          Save
        </button>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
