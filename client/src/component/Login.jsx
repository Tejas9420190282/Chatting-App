
// Login.jsx

import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const nevigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("Login:", { email, password });

        const responce = await axios.post(` http://localhost:7878/login`, {
            email,
            password,
        });

        if (responce.data.redirect) {
          nevigate(responce.data.redirect);
        }

        if (responce.data.roomId) {
          
          sessionStorage.setItem('roomId', responce.data.roomId)
        }

        if (responce.data.user) {
            
            sessionStorage.setItem(`userName`, responce.data.user.name)
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-4 p-2 border border-gray-300 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border border-gray-300 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                >
                    Login
                </button>

                <p className="mt-4 text-sm text-center">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-500 hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
}








