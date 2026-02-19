import React from 'react';
import { useNavigate } from 'react-router-dom';
import Baseurl from '../global';
import { useState } from 'react';

const Login = () => {
    const [email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const navigate=useNavigate()
    const handleLogin=async(e)=>{
      e.preventDefault();
      try{
        const response= await fetch(`${Baseurl}/users/login`,{
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({email, password})
        })
        const data =await response.json();
        if (data.token) {
          localStorage.setItem("token", data.token);
          navigate("/al");
        }else{
          alert("Invalid Credentials")
      }
    }catch (err) {
      console.error("Login Error", err)
      alert("Error Came");
  }
};


  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', minWidth:'100vw' }}>
      <div className="card shadow-sm p-4" style={{ width: '350px', borderRadius: '20px', border: '2px solid #333' }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <input 
              type="email" 
              className="form-control rounded-pill border-dark" 
              placeholder="Email" 
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <input 
              type="password" 
              className="form-control rounded-pill border-dark" 
              placeholder="Password" 
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-outline-dark px-4 rounded-pill">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
