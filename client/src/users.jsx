import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // useNavigate import kiya

function Users() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:5000/")
            .then(result => setUsers(result.data))
            .catch(err => console.log(err));
    }, []);

    // Logout function: Token delete karke login page pe bhej dega
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleDelete = (id) => {
        axios.delete('http://localhost:5000/deleteUser/' + id)
            .then(res => {
                console.log(res);
                // Users list ko update karne ka behtar tareeka
                setUsers(users.filter(u => u._id !== id));
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-75 bg-white rounded p-3">
                <div className="d-flex justify-content-between mb-2">
                    <Link to="/create" className='btn btn-success'>Add +</Link>
                    {/* Logout Button add kiya */}
                    <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
                </div>
                
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.age}</td>
                                <td>
                                    <Link to={`/update/${user._id}`} className='btn btn-success'>Update</Link>
                                    <button className="btn btn-danger ms-2" 
                                    onClick={() => handleDelete(user._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Users;