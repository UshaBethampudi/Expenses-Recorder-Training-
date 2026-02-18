import React from 'react';

const Signup = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', minWidth: '100vw' }}>
      <div className="card shadow-sm p-4" style={{ width: '350px', borderRadius: '20px', border: '2px solid #333' }}>
        <h2 className="text-center mb-4">Sign Up</h2>
        <form>
          <div className="mb-3">
            <input 
              type="text" 
              className="form-control rounded-pill border-dark" 
              placeholder="Name" 
              required
            />
          </div>
          <div className="mb-3">
            <input 
              type="email" 
              className="form-control rounded-pill border-dark" 
              placeholder="Email" 
              required
            />
          </div>
          <div className="mb-4">
            <input 
              type="password" 
              className="form-control rounded-pill border-dark" 
              placeholder="Password" 
              required
            />
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-outline-dark px-4 rounded-pill">
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
