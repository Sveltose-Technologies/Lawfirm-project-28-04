import React from "react";
import { Search, Download, Edit, Trash2, UserPlus } from "lucide-react";

const RolePermissions = () => {
  const modules = [
    "Dashboard",
    "Pos management",
    "Order management",
    "Product management",
    "Promotion management",
    "Help and support section",
    "Reports and analytics",
    "Blog management",
    "User management",
    "Business settings",
    "System settings",
    "3rd party setup",
    "Themes and addons",
  ];

  const roles = [
    {
      id: 1,
      name: "Role",
      modules: "Product Management ,",
      date: "21-Apr-22",
      status: true,
    },
    {
      id: 2,
      name: "Product Manager",
      modules: "Order Management , Product Management ,",
      date: "21-Mar-22",
      status: true,
    },
  ];

  return (
    <div className="page-container">
      {/* 1. HEADER SECTION */}
      <div className="header-area">
        <UserPlus size={22} color="#334257" />
        <h1 className="page-title" style={{ fontSize: 30 }}>
          Employee Role Setup
        </h1>
      </div>

      {/* 2. SETUP FORM CARD */}
      <div className="content-card">
        <div className="form-group">
          <label className="input-label">Role name</label>
          <input type="text" placeholder="Ex:Store" className="text-input" />
        </div>

        <div className="permissions-container">
          <div className="permissions-header">
            <span className="section-subtitle">Module permission</span>
            <label className="checkbox-item select-all">
              <input type="checkbox" /> Select All
            </label>
          </div>

          <div className="modules-grid">
            {modules.map((m) => (
              <label key={m} className="checkbox-item">
                <input type="checkbox" />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="button-row">
          <button className="btn-primary">Submit</button>
        </div>
      </div>

      {/* 3. ROLES TABLE CARD */}
      <div className="content-card no-padding">
        <div className="table-controls">
          <div className="table-title">
            Employee Roles <span className="count-badge">2</span>
          </div>
          <div className="search-export-row">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search role"
                className="text-input search-input"
              />
              <Search size={16} className="search-icon" />
            </div>
            <button className="btn-export">
              <Download size={15} /> Export
            </button>
          </div>
        </div>

        <div className="responsive-table">
          <table className="main-table">
            <thead>
              <tr>
                <th>SL</th>
                <th>Role Name</th>
                <th>Modules</th>
                <th>Created At</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role, index) => (
                <tr key={role.id}>
                  <td>{index + 1}</td>
                  <td className="role-name-cell">{role.name}</td>
                  <td className="modules-cell">{role.modules}</td>
                  <td>{role.date}</td>
                  <td>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked={role.status} />
                      <span className="slider"></span>
                    </label>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit">
                        <Edit size={16} />
                      </button>
                      <button className="btn-icon delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* STYLES SECTION */}
      <style jsx>{`
        .page-container {
          background-color: #f8f9fb;
          min-height: 100vh;
          padding: 2rem;
          font-family:
            "Inter",
            -apple-system,
            sans-serif;
          color: #334257;
        }

        .header-area {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 20px;
          font-weight: 700;
          margin: 0;
        }

        .content-card {
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #edf2f7;
          padding: 2rem;
          margin-bottom: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        .no-padding {
          padding: 0;
        }

        .form-group {
          max-width: 450px;
          margin-bottom: 24px;
        }

        .input-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #4b5563;
        }

        .text-input {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          font-size: 14px;
          outline: none;
        }

        .text-input:focus {
          border-color: #1b5da7;
        }

        .permissions-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .section-subtitle {
          font-weight: 700;
          font-size: 14px;
        }

        .modules-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        @media (max-width: 1024px) {
          .modules-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .modules-grid {
            grid-template-columns: 1fr;
          }
        }

        .checkbox-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          cursor: pointer;
          color: #4b5563;
        }

        .checkbox-item input {
          accent-color: #1b5da7;
          width: 16px;
          height: 16px;
        }

        .button-row {
          display: flex;
          justify-content: flex-end;
          margin-top: 20px;
        }

        .btn-primary {
          background-color: #1b5da7;
          color: white;
          border: none;
          padding: 10px 36px;
          border-radius: 4px;
          font-weight: 700;
          cursor: pointer;
        }

        /* Table Styling */
        .table-controls {
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #f1f5f9;
        }

        .table-title {
          font-weight: 700;
          font-size: 15px;
        }

        .count-badge {
          background: #e0eefe;
          color: #1b5da7;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          margin-left: 6px;
        }

        .search-export-row {
          display: flex;
          gap: 12px;
        }

        .search-box {
          position: relative;
        }

        .search-input {
          padding-right: 36px;
          width: 220px;
        }

        .search-icon {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .btn-export {
          background: white;
          border: 1px solid #1b5da7;
          color: #1b5da7;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 16px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
        }

        .responsive-table {
          overflow-x: auto;
        }

        .main-table {
          width: 100%;
          border-collapse: collapse;
        }

        .main-table thead {
          background-color: #f8f9fb;
        }

        .main-table th {
          padding: 14px 20px;
          font-size: 13px;
          text-align: left;
          color: #1f2937;
        }

        .main-table td {
          padding: 18px 20px;
          font-size: 13px;
          border-bottom: 1px solid #f8f9fb;
        }

        .role-name-cell {
          font-weight: 600;
          color: #111827;
        }

        .modules-cell {
          color: #6b7280;
          line-height: 1.5;
        }

        /* Toggle */
        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 42px;
          height: 22px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #d1d5db;
          transition: 0.3s;
          border-radius: 34px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.3s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: #1b5da7;
        }
        input:checked + .slider:before {
          transform: translateX(20px);
        }

        /* Actions */
        .action-btns {
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .btn-icon {
          padding: 6px;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
        }

        .edit {
          border: 1px solid #1b5da7;
          color: #1b5da7;
        }
        .delete {
          border: 1px solid #fecaca;
          color: #ef4444;
        }
      `}</style>
    </div>
  );
};

export default RolePermissions;
