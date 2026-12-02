const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());
const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || 'workouts',
  user: process.env.PGUSER || 'workouts',
  password: process.env.PGPASSWORD || 'local-learning-only',
});

async function initialize() {
  await pool.query(
    'CREATE TABLE IF NOT EXISTS workouts (id SERIAL PRIMARY KEY, activity TEXT NOT NULL, minutes INTEGER NOT NULL CHECK (minutes > 0), workout_date DATE NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())'
  );
}

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch {
    res.status(503).json({ error: 'database unavailable' });
  }
});

app.get('/api/workouts', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, activity, minutes, workout_date FROM workouts ORDER BY workout_date DESC, id DESC'
    );
    res.json(result.rows);
  } catch {
    res.status(503).json({ error: 'database unavailable' });
  }
});

app.post('/api/workouts', async (req, res) => {
  const activity = typeof req.body.activity === 'string' ? req.body.activity.trim() : '';
  const minutes = Number(req.body.minutes);
  const workoutDate = req.body.workoutDate;
  if (!activity || activity.length > 80 || !Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
    return res.status(400).json({ error: 'Provide an activity and a duration from 1 to 1440 minutes' });
  }
  if (typeof workoutDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(workoutDate)) {
    return res.status(400).json({ error: 'workoutDate must use YYYY-MM-DD' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO workouts (activity, minutes, workout_date) VALUES ($1, $2, $3) RETURNING id, activity, minutes, workout_date',
      [activity, minutes, workoutDate]
    );
    res.status(201).json(result.rows[0]);
  } catch {
    res.status(400).json({ error: 'Workout date is invalid' });
  }
});

const port = Number(process.env.PORT || 3000);
initialize()
  .then(() => app.listen(port, '0.0.0.0'))
  .catch((error) => {
    console.error('Could not initialize database:', error.message);
    process.exit(1);
  });
