import React from 'react';
import { useEffect, useState } from 'react';
import Baseurl from '../global';

const ManageCategories = () => {
  // const categories = ['Food', 'Rent', 'Travel', 'Entertainment', 'Health', 'Shopping'];
  const[categories, setCategories]= useState([]);
  const [loading, setLoading]=useState(true);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
          if (!token) {
            alert("You need to login first");
            navigate("/login");
            return;
        }
        const response = await fetch(`${Baseurl}/categories`, {
          method: 'GET',
          headers: {'Authorization': `Bearer ${token}`,},
      });
    const data = await response.json();
  if (data.payload) {
    setCategories(data.payload);
    } else {
    alert("No categories found.");
    }
    } catch (error) {
      console.error("Error fetching categories:", error);
      alert("Error fetching categories.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) {
        return <div>Loading categories...</div>;
    }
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
            <div key={cat._id} className="d-flex justify-content-between align-items-center mb-3">
              <span className="fs-5">{cat.title}</span>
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
