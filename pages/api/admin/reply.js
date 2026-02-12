import { connect } from '../../../lib/db';
import Message from '../../../models/Message';
import { verifyToken } from '../../../utils/auth';
import nodemailer from 'nodemailer';

export default async function handler(req,res){
  await connect();
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Unauthorized'});
  const token = auth.split(' ')[1];
  const payload = verifyToken(token);
  if(!payload) return res.status(401).json({message:'Unauthorized'});

  if(req.method !== 'POST') return res.status(405).end();
  const { messageId, replyText } = req.body;
  if(!messageId || !replyText) return res.status(400).json({message:'Missing fields'});

  const msg = await Message.findById(messageId).lean();
  if(!msg) return res.status(404).json({message:'Message not found'});
  if(!msg.email) return res.status(400).json({message:'Customer has no email to reply to'});

  try{
    const transporter = nodemailer.createTransport({
      host:process.env.SMTP_HOST,
      port:process.env.SMTP_PORT || 587,
      auth:{user:process.env.SMTP_USER, pass:process.env.SMTP_PASS}
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: msg.email,
      subject: `Reply from Adekunle Nurudeen Aderibigbe`,
      text: replyText
    });

    return res.json({ok:true});
  }catch(e){
    console.error('Reply email error',e);
    return res.status(500).json({message:'Failed to send email'});
  }
}
