import React from 'react';

const Profile = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', minWidth:'100vw' }}>
      <div className="card shadow-sm p-4" style={{ width: '350px', borderRadius: '30px', border: '2px solid #333' }}>
        <h2 className="text-center mb-5">Profile</h2>
        
        <div className="profile-details px-2">
          <div className="mb-4">
            <h5 className="mb-1">Name : </h5>
            <div className="border-bottom border-dark pb-3"></div>
          </div>

          <div className="mb-4">
            <h5 className="mb-1">Email : </h5>
            <div className="border-bottom border-dark pb-3"></div>
          </div>

          <div className="mb-5">
            <h5 className="mb-1">Password : </h5>
            <div className="border-bottom border-dark pb-3"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
