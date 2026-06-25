require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const visitorRoutes = require('./routes/visitorRoutes');
const { seedDatabase } = require('./seed');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist/assignment-7-final-project-jrodthedesigner')));

mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log('✅ MongoDB connected');
  // Public-demo self-reset: when DEMO_RESET=true, wipe and re-seed the default
  // sample visitors on startup and on a timer, so visitor edits (including
  // anything inappropriate) don't persist. Leave unset for a private deployment.
  if (process.env.DEMO_RESET === 'true') {
    try {
      await seedDatabase();
    } catch (err) {
      console.error('Seed on startup failed:', err.message);
    }
    const resetMinutes = Number(process.env.RESET_INTERVAL_MINUTES) || 180;
    setInterval(() => {
      seedDatabase().catch((err) => console.error('Scheduled reset failed:', err.message));
    }, resetMinutes * 60 * 1000);
    console.log(`Demo reset enabled: on startup + every ${resetMinutes} min`);
  }
}).catch(err => console.error('❌ Mongo error:', err));

app.use('/api/visitors', visitorRoutes);

// On-demand reset to the default demo data. Public by default; if RESET_SECRET
// is set, require a matching `x-reset-secret` header (so only you can trigger it).
app.post('/api/reset', async (req, res) => {
  const secret = process.env.RESET_SECRET;
  if (secret && req.get('x-reset-secret') !== secret) {
    return res.status(403).json({ error: 'Reset is restricted.' });
  }
  try {
    await seedDatabase();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/assignment-7-final-project-jrodthedesigner/index.html'));
});

module.exports = app;
