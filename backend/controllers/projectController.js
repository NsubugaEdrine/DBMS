const db = require('../config/db');

// Submit a new project (Only accessible by authenticated Students)
exports.submitProject = async (req, res) => {
  try {
    const { title, description, category, technologies, github_link } = req.body;
    const student_id = req.user.id; // Extracted from JWT token by auth middleware
    const document_url = req.file ? `/uploads/${req.file.filename}` : null; // Path to the uploaded PDF

    // Security check: Ensure role is Student
    if (req.user.role !== 'Student') {
      return res.status(403).json({ msg: 'Only students can submit projects' });
    }

    // Insert project data into MySQL
    const [result] = await db.pool.execute(
      'INSERT INTO projects (title, description, category, technologies, github_link, document_url, student_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, category, technologies, github_link, document_url, student_id, 'Pending']
    );

    res.status(201).json({ msg: 'Project submitted successfully', id: result.insertId });
  } catch (err) {
    console.error("Submission error:", err.message);
    res.status(500).send('Server Error');
  }
};

// Retrieve projects for the gallery
exports.getProjects = async (req, res) => {
  try {
    let query = `
      SELECT p.*, u.name as student_name, f.name as faculty_name 
      FROM projects p
      JOIN users u ON p.student_id = u.id
      LEFT JOIN faculties f ON u.faculty_id = f.id
    `;
    
    const statusFilter = req.query.status;
    
    // Logic: Default to 'Approved' projects for the public gallery.
    // If a specific status is requested (e.g., by an admin), filter by that.
    if (statusFilter) {
      query += ` WHERE p.status = '${statusFilter}'`;
    } else {
      query += ` WHERE p.status = 'Approved'`;
    }

    query += ` ORDER BY p.created_at DESC`;

    const projectsList = await db.query(query);
    res.json(projectsList.rows); // Return the list of projects to the frontend
  } catch (err) {
    console.error("Error fetching projects:", err.message);
    res.status(500).send('Server Error');
  }
};

// Update Project Status (Supervisor/Admin only)
exports.updateProjectStatus = async (req, res) => {
  try {
    if (req.user.role === 'Student') {
      return res.status(403).json({ msg: 'Not authorized to approve/reject' });
    }

    const { status } = req.body;
    const projectId = req.params.id;

    if (!['Approved', 'Rejected'].includes(status)) {
        return res.status(400).json({ msg: 'Invalid status' });
    }

    await db.pool.execute('UPDATE projects SET status = ? WHERE id = ?', [status, projectId]);
    
    res.json({ msg: `Project marked as ${status}` });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Retrieve projects submitted by the authenticated user
exports.getMyProjects = async (req, res) => {
  try {
    const student_id = req.user.id;
    const query = `
      SELECT p.*, f.name as faculty_name 
      FROM projects p
      JOIN users u ON p.student_id = u.id
      LEFT JOIN faculties f ON u.faculty_id = f.id
      WHERE p.student_id = ?
      ORDER BY p.created_at DESC
    `;

    const projectsList = await db.query(query, [student_id]);
    res.json(projectsList.rows);
  } catch (err) {
    console.error("Error fetching personal projects:", err.message);
    res.status(500).send('Server Error');
  }
};
