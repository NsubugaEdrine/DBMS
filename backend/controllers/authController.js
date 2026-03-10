const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user: Validates existence, hashes password, saves to DB, and returns a JWT
exports.register = async (req, res) => {
  const { name, email, password, role, faculty_id } = req.body;

  try {
    // 1. Check if the email is already registered to prevent duplicates
    const existingUser = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // 2. Securely hash the plain-text password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // 3. Save the new user record into the database
    const [result] = await db.pool.execute(
      'INSERT INTO users (name, email, password_hash, role, faculty_id) VALUES (?, ?, ?, ?, ?)',
      [name, email, password_hash, role || 'Student', faculty_id || null]
    );

    const newUserId = result.insertId;

    // 4. Generate a JSON Web Token (JWT) so the user is logged in immediately
    const payload = {
      user: {
        id: newUserId,
        role: role || 'Student'
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        // Return both the token and simple user profile info
        res.status(201).json({ token, user: { id: newUserId, name, email, role: role || 'Student' } });
      }
    );
  } catch (err) {
    console.error("Registration error:", err.message);
    res.status(500).send('Server Error');
  }
};

// Login User: Validates email and password, then returns a JWT if successful
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find the user by email
    const usersRecord = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (usersRecord.rows.length === 0) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const user = usersRecord.rows[0];

    // 2. Compare the provided password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 3. Generate a JWT for session management
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        // Return token and user info for the frontend to store
        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
      }
    );
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).send('Server Error');
  }
};

// Get current logged-in user details: Uses the ID from the decoded JWT token
exports.getMe = async (req, res) => {
  try {
    // req.user.id is populated by the auth middleware from the valid JWT
    const userRecords = await db.query('SELECT id, name, email, role, faculty_id, created_at FROM users WHERE id = ?', [req.user.id]);
    if (userRecords.rows.length === 0) {
       return res.status(404).json({ msg: 'User not found' });
    }
    res.json(userRecords.rows[0]);
  } catch (err) {
    console.error("Fetch profile error:", err.message);
    res.status(500).send('Server Error');
  }
};
