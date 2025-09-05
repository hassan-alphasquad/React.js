import React from 'react'
import {useState} from 'react';
import { useNavigate } from "react-router-dom";
const SignUp  = () => {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const navigate = useNavigate();
const handleSignup = () =>{
  if (!name || !email || !password) {
    
    alert('plz fill all the field')
    return;
  }
  const userdata = {
    name, 
    email,
    password,
  }; 
  


  localStorage.setItem('User', JSON.stringify(userdata));

alert('signup successfully! data saved in local storage');

setname('');
    setemail('');
    setpassword('');


    // alert("Signup successful!");
    navigate("/login");



};



  return (
    <div>
        <div className="h-96 flex flex-col border border-gray-300 px-3 py-3 bg-gray-200 items-center bg-gradient-to-br to-blue-500 from-yellow-500">
    <h2 className="text-center text-2xl font-extrabold my-3">Signup</h2>
    <input className="p-2 m-2 w-96 rounded-4xl" type="text" id='text'  value={name} onChange={(e) => setname(e.target.value)} placeholder="Full Name" />
    <input className="p-2 m-2 w-96 rounded-4xl" type="email" id='email'  value={email} onChange={(e) => setemail(e.target.value)} placeholder="email" />
    <input className="p-2 m-2 w-96 rounded-4xl" type="password" id='password'  value={password} onChange={(e) => setpassword(e.target.value)} placeholder="password" />
    <button className="p-2 m-2 w-96 border-gray-300 bg-blue-600 hover:text-white font-bold" onClick={handleSignup}>Signup</button>
    <p className="text-center font-light">Already have an account? <a  href="index.html">Login here</a></p>
</div>
<div> 
  <h1>hellow how are you</h1>
</div>
</div>
  )
};

export default SignUp