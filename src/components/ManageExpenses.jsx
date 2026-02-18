import React from 'react';

const ManageExpenses = () => {
  const expenses = [
    { id: 1, amount: '₹ 500',  desc: 'Lunch', date: '18 Feb 2026' },
    { id: 2, amount: '₹ 2500', desc: 'Petrol', date: '17 Feb 2026' },
    { id: 3, amount: '₹ 50', desc: 'Tea', date: '16 Feb 2026' },
    { id: 4, amount: '₹ 400', desc: 'Vegetables', date: '14 Feb 2026' },
    { id: 5, amount: '₹ 60', desc: 'Snacks', date: '15 Feb 2026' },
    { id: 6, amount: '₹ 1000', desc: 'Dinner', date: '13 Feb 2026' }
  ];

  return (
    <div className="vw-100 vh-100 d-flex justify-content-center align-items-center bg-light pt-5">
      <div 
        className="card shadow-sm p-3 position-relative" 
        style={{ 
          width: '350px', 
          height: '600px', 
          borderRadius: '30px', 
          border: '2px solid #333',
          backgroundColor: '#fff',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <h2 className="text-center mb-3">Manage Expenses</h2>

        {/* FILTERS SECTION */}
        <div className="filters-section mb-3">
          <p className="small mb-1 fw-bold">Filters</p>
          <select className="form-select rounded-pill border-dark mb-2">
            <option>Select Category</option>
          </select>
          <div className="d-flex gap-2">
            <input type="text" className="form-control rounded-pill border-dark" placeholder="From" />
            <input type="text" className="form-control rounded-pill border-dark" placeholder="To" />
            <button className="btn btn-dark w-100 rounded-pill fw-bold shadow-sm">
            Filter
          </button>          
          </div>
        </div>

        <p className="small mb-2 fw-bold border-top pt-2">Expenses</p>

        {/* SCROLLABLE LIST - Mapping unique items now */}
        <div 
          className="flex-grow-1" 
          style={{ overflowY: 'auto', scrollbarWidth: 'none' }}
        >
          {expenses.map((item) => (
            <div key={item.id} className="card p-2 mb-3 border-dark" style={{ borderRadius: '15px' }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="mb-0 fw-bold">{item.amount}</h5>
                  <small className="text-muted d-block fw-bold" style={{color: '#0d6efd !important'}}>{item.category}</small>
                  <small className="text-muted">{item.desc}</small>
                </div>
                <div className="text-end">
                  <small className="d-block mb-2 text-muted" style={{fontSize: '10px'}}>{item.date}</small>
                  <div className="d-flex gap-1 justify-content-end">
                    <button className="btn btn-sm btn-outline-dark fw-bold" style={{ width: '30px', padding: '2px' }}>E</button>
                    <button className="btn btn-sm btn-outline-danger fw-bold" style={{ width: '30px', padding: '2px' }}>D</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FLOATING PLUS BUTTON */}
        <button 
          className="btn btn-dark rounded-circle shadow position-absolute d-flex align-items-center justify-content-center" 
          style={{ 
            width: '50px', 
            height: '50px', 
            fontSize: '1.5rem', 
            bottom: '20px', 
            right: '20px',
            border: '2px solid white'
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ManageExpenses;
