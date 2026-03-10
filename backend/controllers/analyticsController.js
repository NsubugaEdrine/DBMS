const db = require('../config/db');

// Get generic dashboard stats
exports.getStats = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ msg: 'Admin access required' });
    }

    // Total Projects
    const totalProjectsRes = await db.query('SELECT COUNT(*) as count FROM projects');
    const totalProjects = totalProjectsRes.rows[0].count;

    // Projects by Status
    const statusRes = await db.query('SELECT status, COUNT(*) as count FROM projects GROUP BY status');
    
    // Recent Projects
    const recentProjectsRes = await db.query('SELECT id, title, status, created_at FROM projects ORDER BY created_at DESC LIMIT 5');

    res.json({
        totalProjects,
        statusCounts: statusRes.rows,
        recentProjects: recentProjectsRes.rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
