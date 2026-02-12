import { connect } from '../../../lib/db';
import Message from '../../../models/Message';
import nodemailer from 'nodemailer';

export default async function handler(req,res){
  await connect();
  if(req.method !== 'POST') return res.status(405).end();
  const { name, phone, email, message } = req.body;
  if(!name || !message) return res.status(400).json({message:'Missing fields'});
  const doc = new Message({name,phone,email,message});
  await doc.save();

  // send email to admin
  try{
    const transporter = nodemailer.createTransport({
      host:process.env.SMTP_HOST,
      port:process.env.SMTP_PORT || 587,
      auth:{user:process.env.SMTP_USER, pass:process.env.SMTP_PASS}
    });
    const adminEmail = process.env.ADMIN_EMAIL;
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: adminEmail,
      subject: `New contact from ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    // auto-reply to customer if email provided
    if(email){
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        subject: `Thanks for contacting Adekunle Nurudeen Aderibigbe`,
        text: `Hello ${name},\n\nThank you for your inquiry. We received your message and will respond shortly.\n\nBest regards,\nAdekunle Nurudeen Aderibigbe`
      });
    }
  }catch(e){
    console.error('Email error',e);
  }

  res.json({ok:true});
}
