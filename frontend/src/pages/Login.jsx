import { useState } from "react";
import axios from "axios";
function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleLogin = async () => {
    try {
    const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
            email,
            password,
        }
    );
        alert(response.data.message);
    } catch (error) {
        console.log(error);
        alert("Login Failed");
    }
};
return (
    <div
    style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
    }}
    >
    <h1
        style={{
            marginBottom: "30px",
            fontSize: "50px",
        }}
    >
        Login Page
    </h1>
    <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "320px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
    />
    <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "320px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
    />
    <button
        onClick={handleLogin}
        style={{
            padding: "12px 25px",
            backgroundColor: "#38bdf8",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
        }}
    >
        Login
    </button>
    </div>
);
}
export default Login;