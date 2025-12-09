const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin || !await bcrypt.compare(password, admin.password)) {
    return res.status(400).send('Invalid credentials');
  }
  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
  res.json({ token });
});

// Create default admin (run once)
router.post('/setup', async (req, res) => {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = new Admin({ username: 'admin', password: hashedPassword });
  await admin.save();
  res.json({ message: 'Admin created' });
});

module.exports = router;