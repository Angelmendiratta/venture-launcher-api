const express = require('express');
const app = express();

app.use(express.json()); // lets us read JSON from requests

// In-memory array to store founders
const founders = [];

// ── POST /founders ──────────────────────────────────────
app.post('/founders', (req, res) => {
  const { name, email, role, sectors } = req.body;

  // Basic validation
  if (!name || !email || !role || !sectors) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required: name, email, role, sectors'
    });
  }

  // Validate role
  if (!['founder', 'investor'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Role must be either "founder" or "investor"'
    });
  }

  // Validate sectors is an array and not empty
  if (!Array.isArray(sectors) || sectors.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Sectors must be a non-empty array of strings'
    });
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address'
    });
  }

  // Check for duplicate email
  const exists = founders.find(f => f.email === email);
  if (exists) {
    return res.status(409).json({
      success: false,
      message: 'A founder with this email already exists'
    });
  }

  // Create founder object
  const newFounder = {
    id: founders.length + 1,
    name,
    email,
    role,
    sectors,
    createdAt: new Date().toISOString()
  };
  founders.push(newFounder);

  return res.status(201).json({
    success: true,
    message: 'Founder added successfully',
    data: newFounder
  });
});

// ── GET /founders ────────────────────────────────────────
app.get('/founders', (req, res) => {
  return res.status(200).json({
    success: true,
    count: founders.length,
    data: founders
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});