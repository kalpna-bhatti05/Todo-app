
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        number: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        number: formData.number,
                        email: formData.email,
                        password: formData.password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message);

                setFormData({
                    name: "",
                    number: "",
                    email: "",
                    password: "",
                    confirmPassword: ""
                });

                navigate("/login");

            } else {
                setMessage(data.message || "Registration failed");
            }

        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">

                <h1>Create Account</h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="number"
                        placeholder="Enter Number"
                        value={formData.number}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">
                        Register
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
