// Run this file with: node lib/seedAdmin.js to create initial admin
const bcrypt = require('bcryptjs');
const { connect } = require('./db');
const Admin = require('../models/Admin');

(async ()=>{
  await connect();
  const username = process.env.ADMIN_USER || 'admin';
  const password = process.env.ADMIN_PASS || 'password123';
  const existing = await Admin.findOne({username});
  if(existing){
    console.log('Admin already exists:',username);process.exit(0);
  }
  const hash = await bcrypt.hash(password,10);
  const a = new Admin({username,passwordHash:hash});
  await a.save();
  console.log('Admin created:',username,'password:',password);
  process.exit(0);
})();
