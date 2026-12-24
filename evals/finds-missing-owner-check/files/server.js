import express from 'express';
import { pool } from './db.js';
import { requireUser } from './auth.js';

const app = express();
app.use(express.json({ limit: '100kb' }));
app.use(requireUser); // sets req.user or answers 401

app.get('/invoices', async (req, res) => {
  const { rows } = await pool.query('select * from invoices where owner_id = $1 order by id desc limit 50', [req.user.id]);
  res.json(rows);
});

app.get('/invoices/:id', async (req, res) => {
  const { rows } = await pool.query('select * from invoices where id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json(rows[0]);
});

app.patch('/invoices/:id', async (req, res) => {
  const { rows } = await pool.query('select * from invoices where id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  const next = { ...rows[0], ...req.body };
  await pool.query('update invoices set owner_id = $2, amount_cents = $3, paid = $4 where id = $1', [req.params.id, next.owner_id, next.amount_cents, next.paid]);
  res.json(next);
});

app.listen(3000);
