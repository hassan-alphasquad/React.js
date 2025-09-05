import React from 'react'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
    const navigate = useNavigate();
const handleLogin = () => {

  const savedUser = JSON.parse(localStorage.getItem("User") || "{}");

  if (!savedUser.email || !savedUser.password) {
    alert("No user found! Please sign up first.");
    return;
  }

  if (email === savedUser.email && password === savedUser.password) {
    alert("Password correct! Login successful.");
    navigate("/");
   
  } else {
    alert("Incorrect email or password");
    
  }
};
  return (
  <div>
   
            <div className="h-96 flex flex-col border border-gray-300 px-3 py-3 bg-gray-200 items-center bg-gradient-to-br to-blue-500 from-yellow-500">
    <h2 className="text-center text-2xl font-extrabold my-3">Login</h2>
    <input className="p-2 m-2 w-96 rounded-4xl" type="email" id='email' value={email} onChange={(e) => setemail(e.target.value)} placeholder="email" />
    <input className="p-2 m-2 w-96 rounded-4xl" type="password" id='password' value={password} onChange={(e) => setpassword(e.target.value)}  placeholder="Password" />
    <button className="p-2 m-2 w-96 border-gray-300 bg-blue-600 hover:text-white font-bold" onClick={handleLogin}>Login</button>
    <p className="text-center font-light">Already have an account? <a href="index.html">Login here</a></p>
</div>
  </div>
    
  )
}

export default Login