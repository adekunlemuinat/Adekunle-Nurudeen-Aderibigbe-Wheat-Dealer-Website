import { connect } from '../../../lib/db';
import Admin from '../../../models/Admin';
import bcrypt from 'bcryptjs';
import { signAdmin } from '../../../utils/auth';

export default async function handler(req,res){
  await connect();
  if(req.method !== 'POST') return res.status(405).end();
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if(!admin) return res.status(401).json({message:'Invalid credentials'});
  const ok = await bcrypt.compare(password, admin.passwordHash);
  if(!ok) return res.status(401).json({message:'Invalid credentials'});
  const token = signAdmin({id:admin._id,username:admin.username});
  res.json({token});
}
