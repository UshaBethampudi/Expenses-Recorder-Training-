import React from 'react';

const ManageCategories = () => {
  const categories = ['Food', 'Rent', 'Travel', 'Entertainment', 'Health', 'Shopping'];

  return (
    <div className="vw-100 vh-100 d-flex justify-content-center align-items-center bg-light">
      <div 
        className="card shadow-sm p-4" 
        style={{ 
          width: '350px', 
          height: '550px', 
          borderRadius: '30px', 
          border: '2px solid #333',
          backgroundColor: '#fff',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <h2 className="text-center mb-4">Manage Categories</h2>
        <div className="d-flex justify-content-between border-bottom border-dark pb-2 mb-3 px-2 fw-bold">
          <span>Title</span>
          <span>Actions</span>
        </div>
        <div 
          className="flex-grow-1" 
          style={{ 
            overflowY: 'auto', 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none' 
          }}
        >
          {categories.map((cat) => (
            <div key={cat} className="d-flex justify-content-between align-items-center mb-3">
              <span className="fs-5">{cat}</span>
              <button 
                className="btn btn-outline-danger btn-sm rounded-3 fw-bold" 
                style={{ width: '35px', height: '35px', border: '1px solid #333' }}
              >
                D
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;
