
import React, { useState } from "react";
import "./Login.css";

const Login = () => {

  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !phone || !email || !password) {
      alert("Please fill all the fields");
    } else {
      alert("Registration Successful!");
    }
  };

  return (
    <div className="login-card">

      <h1>Login / Signup</h1>
      <p>Welcome to Shopping Zone</p>

      <form onSubmit={handleSubmit}>

        <label>Username</label>
        <input type="text" placeholder="Enter your username"value={username}
          onChange={(e) => setUsername(e.target.value)}  />

        <label>Phone Number</label>
        <input type="phone"  placeholder="Enter your phone number" value={phone}
          onChange={(e) => setPhone(e.target.value)}  />

        <label>Email ID</label>
        <input type="email" placeholder="Enter your email ID"  value={email}
          onChange={(e) => setEmail(e.target.value)}  />

        <label>Password</label>
        <input  type="password" placeholder="Enter your password" value={password}
          onChange={(e) => setPassword(e.target.value)}  />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Login;
