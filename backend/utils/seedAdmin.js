// One-time setup script — creates the single admin user from .env values.
// Run once with `npm run seed:admin`, then change ADMIN_PASSWORD in .env (or just
// forget it — the login only ever checks the hashed value stored in MongoDB).
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

(async () => {
  await connectDB();

  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding.');
    process.exit(1);
  }

  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    console.log(`Admin already exists for ${ADMIN_EMAIL} — skipping.`);
    process.exit(0);
  }

  await User.create({
    name: ADMIN_NAME || 'Admin',
    email: ADMIN_EMAIL.toLowerCase(),
    password: ADMIN_PASSWORD,
  });

  console.log(`Admin user created for ${ADMIN_EMAIL}.`);
  process.exit(0);
})();
