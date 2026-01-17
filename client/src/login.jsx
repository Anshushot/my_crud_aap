import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:5000/login", { email, password })
            .then(res => {
                if(res.data.status === "Success") {
                    localStorage.setItem("token", res.data.token); // Token save kiya
                    navigate("/");
                } else {
                    alert(res.data.message);
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-4">
                <form onSubmit={handleSubmit}>
                    <h2 className="mb-3">Login</h2>
                    <div className="mb-3">
                        <label>Email</label>
                        <input type="email" placeholder="Enter Email" className="form-control"
                        onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" placeholder="Enter Password" className="form-control"
                        onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button className="btn btn-success w-100 mb-2">Login</button>
                    <p className="text-center">New Account <Link to="/signup">Signup</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Login;