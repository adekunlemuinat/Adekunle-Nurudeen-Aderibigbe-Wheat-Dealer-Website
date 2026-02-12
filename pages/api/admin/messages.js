import { connect } from '../../../lib/db';
import Message from '../../../models/Message';
import { verifyToken } from '../../../utils/auth';

export default async function handler(req,res){
  await connect();
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Unauthorized'});
  const token = auth.split(' ')[1];
  const payload = verifyToken(token);
  if(!payload) return res.status(401).json({message:'Unauthorized'});

  if(req.method === 'GET'){
    const messages = await Message.find({}).sort({createdAt:-1}).lean();
    res.json(messages);
  } else {
    res.status(405).end();
  }
}
