import { connect } from '../../../lib/db';
import Product from '../../../models/Product';
import { verifyToken } from '../../../utils/auth';
import fs from 'fs';
import path from 'path';

export default async function handler(req,res){
  await connect();
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Unauthorized'});
  const token = auth.split(' ')[1];
  const payload = verifyToken(token);
  if(!payload) return res.status(401).json({message:'Unauthorized'});

  if(req.method === 'GET'){
    const products = await Product.find({}).sort({createdAt:-1}).lean();
    return res.json(products);
  }

  if(req.method === 'PUT'){
    const id = req.query.id || req.body.id;
    if(!id) return res.status(400).json({message:'Missing id'});
    const { name, description, price, imageBase64 } = req.body;
    const update = {};
    if(name !== undefined) update.name = name;
    if(description !== undefined) update.description = description;
    if(price !== undefined) update.price = price !== '' ? Number(price) : undefined;

    if(imageBase64){
      const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
      if(matches){
        const ext = matches[1].split('/')[1] || 'png';
        const data = matches[2];
        const filename = `uploads/${Date.now()}.${ext}`;
        const out = path.join(process.cwd(),'public',filename);
        fs.writeFileSync(out, Buffer.from(data,'base64'));
        update.image = `/${filename}`;
      }
    }

    const updated = await Product.findByIdAndUpdate(id, update, { new: true });
    return res.json(updated);
  }

  if(req.method === 'DELETE'){
    const id = req.query.id || req.body.id;
    if(!id) return res.status(400).json({message:'Missing id'});
    await Product.findByIdAndDelete(id);
    return res.json({ok:true});
  }

  res.status(405).end();
}
import { connect } from '../../../lib/db';
import Product from '../../../models/Product';
import { verifyToken } from '../../../utils/auth';

export default async function handler(req,res){
  await connect();
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Unauthorized'});
  const token = auth.split(' ')[1];
  const payload = verifyToken(token);
  if(!payload) return res.status(401).json({message:'Unauthorized'});

  if(req.method === 'GET'){
    const products = await Product.find({}).sort({createdAt:-1});
    res.json(products);
  } else if(req.method === 'POST'){
    // create handled in public API to allow image base64; here just an example
    const { name, description, price, imageBase64 } = req.body;
    const p = new Product({name,description,price});
    await p.save();
    res.json({ok:true});
  } else {
    res.status(405).end();
  }
}
