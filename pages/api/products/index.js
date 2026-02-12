import { connect } from '../../../lib/db';
import Product from '../../../models/Product';
import fs from 'fs';
import path from 'path';

export default async function handler(req,res){
  await connect();
  if(req.method === 'GET'){
    const products = await Product.find({}).sort({createdAt:-1}).lean();
    res.json(products);
  } else if(req.method === 'POST'){
    // Admin creating product via base64 image or image url
    const { name, description, price, imageBase64 } = req.body;
    let imagePath = '';
    if(imageBase64){
      const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
      if(matches){
        const ext = matches[1].split('/')[1] || 'png';
        const data = matches[2];
        const filename = `uploads/${Date.now()}.${ext}`;
        const out = path.join(process.cwd(),'public',filename);
        fs.writeFileSync(out, Buffer.from(data,'base64'));
        imagePath = `/${filename}`;
      }
    }
    const p = new Product({name,description,price:price?Number(price):undefined,image:imagePath});
    await p.save();
    res.status(201).json({ok:true});
  } else {
    res.status(405).end();
  }
}
