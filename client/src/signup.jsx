import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Backend ko ab name aur phone bhi bhej rahe hain
        axios.post("http://localhost:5000/register", { name, email, phone, password })
            .then(res => {
                alert("Account created! Log in now.");
                navigate("/login");
            })
            .catch(err => {
                console.log(err);
                alert("Signup failed.");
            });
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-4 shadow">
                <form onSubmit={handleSubmit}>
                    <h2 className="mb-3 text-center">Sign Up</h2>
                    
                    <div className="mb-2">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter Name" className="form-control"
                        onChange={(e) => setName(e.target.value)} required />
                    </div>

                    <div className="mb-2">
                        <label>Email</label>
                        <input type="email" placeholder="Enter Email" className="form-control"
                        onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    <div className="mb-2">
                        <label>Phone Number</label>
                        <input type="text" placeholder="Enter Phone Number" className="form-control"
                        onChange={(e) => setPhone(e.target.value)} required />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" placeholder="Enter Password" className="form-control"
                        onChange={(e) => setPassword(e.target.value)} required />
                    </div>

                    <button className="btn btn-success w-100 mb-2">Register</button>
                    <p className="text-center">Already account <Link to="/login">Login</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Signup;