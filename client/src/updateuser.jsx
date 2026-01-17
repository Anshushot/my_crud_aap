import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Hook import kiye hain
import axios from "axios";

function UpdateUser() {
    const { id } = useParams(); // URL se ID lene ke liye (App.jsx mein path="/update/:id" hona chahiye)
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const navigate = useNavigate();

    // 1. Existing data ko fetch karke form mein bharne ke liye
    useEffect(() => {
        axios.get('http://localhost:5000/getUser/' + id)
            .then(result => {
                setName(result.data.name);
                setEmail(result.data.email);
                setAge(result.data.age);
            })
            .catch(err => console.log(err));
    }, [id]);

    // 2. Form submit hone par update request bhejna
    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put("http://localhost:5000/updateUser/" + id, { name, email, age })
            .then(result => {
                console.log(result);
                navigate('/'); // Update ke baad wapas home page par bhej dega
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <form onSubmit={handleUpdate}>
                    <h2>Update User</h2>
                    <div className="mb-2">
                        <label htmlFor="name">Name</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={name} // State se value bind ki
                            onChange={(e) => setName(e.target.value)} 
                        />
                    </div>
                    <div className="mb-2">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            className="form-control" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                    </div>
                    <div className="mb-2">
                        <label htmlFor="age">Age</label>
                        <input 
                            type="number" 
                            className="form-control" 
                            value={age}
                            onChange={(e) => setAge(e.target.value)} 
                        />
                    </div>
                    <button className="btn btn-success">Update</button>
                </form>
            </div>
        </div>
    );
}

export default UpdateUser;