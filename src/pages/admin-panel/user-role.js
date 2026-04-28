import React from "react";
import { Search, Download, Edit, Eye, Plus, UserCircle } from "lucide-react";

const RoleUsers = () => {
  const employees = [
    {
      id: 1,
      name: "Employee 2",
      email: "employee123@gmail.com",
      phone: "01770000003",
      role: "Product Manager",
      image: "https://cdn-icons-png.flaticon.com/512/6596/6596121.png",
    },
    {
      id: 2,
      name: "Employee 1",
      email: "employee@gmail.com",
      phone: "01770000002",
      role: "Product Manager",
      image: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
    },
    {
      id: 3,
      name: "Demo Employee",
      email: "demoem@gmail.com",
      phone: "01770000001",
      role: "Product Manager",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    },
  ];

  return (
    <div className="page-wrapper">
      {/* Header Section */}
      <div className="top-header" style={{ marginBottom: "15px", gap: "8px" }}>
        <UserCircle size={18} color="#334257" />
        <h1
          className="main-title"
          style={{ fontSize: "16px", fontWeight: "700", margin: 0 }}>
          Employee List
        </h1>
      </div>

      {/* Content Card */}
      <div className="table-card">
        <div className="table-top-bar">
          <div className="title-section">
            <h2
              className="table-name"
              style={{ fontSize: "16px", fontWeight: "700", margin: 0 }}>
              Employee Table
            </h2>
            <span className="count-pill">3</span>
          </div>

          <div className="actions-section">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search by name or er"
                className="custom-input"
              />
              <Search size={16} className="search-icon" />
            </div>

            <select className="custom-select">
              <option>All</option>
              <option>Product Manager</option>
              <option>Developer</option>
            </select>

            <button className="btn-filter">Filter</button>
            <button className="btn-outline-blue">
              <Download size={14} /> Export
            </button>
            <button className="btn-solid-blue">
              <Plus size={14} /> Add new
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="responsive-table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="user-info">
                      <img
                        src={emp.image}
                        alt={emp.name}
                        className="user-avatar"
                      />
                      <span className="user-name">{emp.name}</span>
                    </div>
                  </td>
                  <td className="text-secondary">{emp.email}</td>
                  <td className="text-secondary">{emp.phone}</td>
                  <td className="text-secondary">{emp.role}</td>
                  <td>
                    <label className="ios-toggle">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </td>
                  <td>
                    <div className="action-buttons-cell">
                      <button className="icon-btn edit-btn">
                        <Edit size={16} />
                      </button>
                      <button className="icon-btn view-btn">
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .page-wrapper {
          background-color: #f8f9fb;
          min-height: 100vh;
          padding: 2.5rem;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #334257;
        }

        .top-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 25px;
        }

        .main-title {
          font-size: 22px;
          font-weight: 700;
          margin: 0;
        }

        .table-card {
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #edf2f7;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .table-top-bar {
          padding: 20px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .title-section {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .table-name {
          font-size: 16px;
          font-weight: 700;
          margin: 0;
        }

        .count-pill {
          background: #e0eefe;
          color: #1b5da7;
          font-size: 12px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 4px;
        }

        .actions-section {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .search-container {
          position: relative;
        }

        .custom-input {
          padding: 8px 35px 8px 15px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          font-size: 13px;
          width: 240px;
          outline: none;
        }

        .search-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .custom-select {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          font-size: 13px;
          background: white;
          color: #334257;
        }

        .btn-filter {
          background: #1b5da7;
          color: white;
          border: none;
          padding: 8px 20px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
        }

        .btn-outline-blue {
          background: white;
          border: 1px solid #1b5da7;
          color: #1b5da7;
          padding: 8px 15px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .btn-solid-blue {
          background: #1b5da7;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .responsive-table-container {
          overflow-x: auto;
        }

        .employee-table {
          width: 100%;
          border-collapse: collapse;
        }

        .employee-table thead {
          background-color: #f8f9fb;
        }

        .employee-table th {
          padding: 15px 24px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #1f2937;
        }

        .employee-table td {
          padding: 16px 24px;
          font-size: 13px;
          border-bottom: 1px solid #f1f5f9;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
          background: #f1f5f9;
        }

        .user-name {
          font-weight: 600;
          color: #111827;
        }

        .text-secondary {
          color: #6b7280;
        }

        /* IOS Toggle Switch */
        .ios-toggle {
          position: relative;
          display: inline-block;
          width: 42px;
          height: 22px;
        }

        .ios-toggle input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #cbd5e0;
          transition: 0.4s;
          border-radius: 34px;
        }

        .toggle-slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.4s;
          border-radius: 50%;
        }

        input:checked + .toggle-slider {
          background-color: #1b5da7;
        }

        input:checked + .toggle-slider:before {
          transform: translateX(20px);
        }

        .action-buttons-cell {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .icon-btn {
          padding: 6px;
          background: white;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          transition: all 0.2s;
        }

        .edit-btn {
          border: 1px solid #1b5da7;
          color: #1b5da7;
        }

        .view-btn {
          border: 1px solid #cbd5e0;
          color: #1b5da7;
        }

        .edit-btn:hover {
          background: #e0eefe;
        }
        .view-btn:hover {
          background: #f8f9fb;
        }
      `}</style>
    </div>
  );
};

export default RoleUsers;
