'use client';

import { useEffect, useMemo, useState } from 'react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

const defaultForm = {
  name: '',
  email: '',
  position: '',
  salary: ''
};

export default function HomePage() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  const loadEmployees = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/employees`);
      if (!response.ok) {
        throw new Error('Could not load employees.');
      }

      const data = await response.json();
      setEmployees(data);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const resetForm = () => {
    setFormData(defaultForm);
    setEditingId(null);
  };

  const onFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const onEdit = (employee) => {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      salary: String(employee.salary)
    });
    setMessage('');
    setError('');
  };

  const onDelete = async (id) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.message || 'Failed to delete employee.');
      }

      setMessage('Employee deleted successfully.');
      await loadEmployees();

      if (editingId === id) {
        resetForm();
      }
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    const method = isEditing ? 'PUT' : 'POST';
    const endpoint = isEditing
      ? `${API_BASE_URL}/employees/${editingId}`
      : `${API_BASE_URL}/employees`;

    const payload = {
      ...formData,
      salary: Number(formData.salary)
    };

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const responseData = await response.json();
        throw new Error(responseData.message || 'Request failed.');
      }

      setMessage(isEditing ? 'Employee updated.' : 'Employee added.');
      resetForm();
      await loadEmployees();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  return (
    <main className="page-shell">
      <section className="hero">
        <p className="badge">Group 3 - Software Development Methodology</p>
        <h1>Employee Management System</h1>
        <p className="subtitle">
          Add, update, view, and delete employee records through a simple full-stack workflow.
        </p>
      </section>

      <section className="grid-layout">
        <article className="panel form-panel">
          <h2>{isEditing ? 'Update Employee' : 'Add Employee'}</h2>
          <form onSubmit={onSubmit} className="employee-form">
            <label>
              Full Name
              <input
                name="name"
                value={formData.name}
                onChange={onFormChange}
                required
                placeholder="e.g. Rafi Rahman"
              />
            </label>

            <label>
              Email
              <input
                name="email"
                value={formData.email}
                onChange={onFormChange}
                type="email"
                required
                placeholder="e.g. rafi@example.com"
              />
            </label>

            <label>
              Position
              <input
                name="position"
                value={formData.position}
                onChange={onFormChange}
                required
                placeholder="e.g. Backend Engineer"
              />
            </label>

            <label>
              Salary
              <input
                name="salary"
                value={formData.salary}
                onChange={onFormChange}
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="e.g. 50000"
              />
            </label>

            <div className="button-row">
              <button type="submit" className="primary-btn">
                {isEditing ? 'Save Changes' : 'Add Employee'}
              </button>
              {isEditing && (
                <button type="button" className="secondary-btn" onClick={resetForm}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {message && <p className="status success">{message}</p>}
          {error && <p className="status error">{error}</p>}
        </article>

        <article className="panel list-panel">
          <div className="list-header">
            <h2>Employees</h2>
            <button onClick={loadEmployees} className="secondary-btn" type="button">
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="muted">Loading employees...</p>
          ) : employees.length === 0 ? (
            <p className="muted">No employee records yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Salary</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>{employee.position}</td>
                      <td>${Number(employee.salary).toLocaleString()}</td>
                      <td className="action-row">
                        <button className="inline-btn" onClick={() => onEdit(employee)}>
                          Edit
                        </button>
                        <button className="inline-btn danger" onClick={() => onDelete(employee.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>
      </section>
    </main>
  );
}
