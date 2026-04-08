const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { query, initializeDatabase } = require('./db');

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(
  cors({
    origin: process.env.FRONTEND_URL || '*'
  })
);
app.use(express.json());

const validateEmployeePayload = ({ name, email, position, salary }) => {
  if (!name || !email || !position) {
    return 'Name, email, and position are required.';
  }

  if (Number.isNaN(Number(salary)) || Number(salary) < 0) {
    return 'Salary must be a non-negative number.';
  }

  return null;
};

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'employee-management-backend',
    time: new Date().toISOString()
  });
});

app.get('/api/employees', async (_req, res) => {
  try {
    const result = await query('SELECT * FROM employees ORDER BY id DESC');
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employees.', error: error.message });
  }
});

app.get('/api/employees/:id', async (req, res) => {
  try {
    const employeeId = Number(req.params.id);
    const result = await query('SELECT * FROM employees WHERE id = $1', [employeeId]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch employee.', error: error.message });
  }
});

app.post('/api/employees', async (req, res) => {
  try {
    const { name, email, position, salary } = req.body;
    const validationError = validateEmployeePayload({ name, email, position, salary });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const insertQuery = `
      INSERT INTO employees (name, email, position, salary)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const result = await query(insertQuery, [name.trim(), email.trim(), position.trim(), Number(salary)]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ message: 'Email already exists.' });
    }

    return res.status(500).json({ message: 'Failed to create employee.', error: error.message });
  }
});

app.put('/api/employees/:id', async (req, res) => {
  try {
    const employeeId = Number(req.params.id);
    const { name, email, position, salary } = req.body;
    const validationError = validateEmployeePayload({ name, email, position, salary });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updateQuery = `
      UPDATE employees
      SET name = $1, email = $2, position = $3, salary = $4, updated_at = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
    `;

    const result = await query(updateQuery, [
      name.trim(),
      email.trim(),
      position.trim(),
      Number(salary),
      employeeId
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ message: 'Email already exists.' });
    }

    return res.status(500).json({ message: 'Failed to update employee.', error: error.message });
  }
});

app.delete('/api/employees/:id', async (req, res) => {
  try {
    const employeeId = Number(req.params.id);
    const result = await query('DELETE FROM employees WHERE id = $1 RETURNING *', [employeeId]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    return res.status(200).json({ message: 'Employee deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete employee.', error: error.message });
  }
});

const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start backend service:', error);
    process.exit(1);
  }
};

startServer();
