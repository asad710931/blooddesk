import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import path from "path";
import { createWorker } from 'tesseract.js';
import { PDFParse } from 'pdf-parse';
import { mkdir, writeFile } from "fs/promises";

interface useRow extends RowDataPacket{
  id:number;
  name:string;
  contact_number:string;
  blood_group:string;
}

export const POST = async (request: NextRequest) => {
  const data = await request.formData();
  //console.log(data.get('uuid'));
  const uuid=data.get('uuid')?.toString().trim();
  const item=data.get('file') as File | null;
  const doc_type=data.get('doc-type');
  const ext=path.extname(item?.name??'');
  const newName=`${uuid}-${Date.now()}${ext}`;

  const uploadDir = path.join(process.cwd(), "public", "uploads", "verify");
  const newFilePath = path.join(uploadDir, newName);
  
   try {
    if(!item){
      return NextResponse.json({ message: "File Not Found"}, { status: 200 });
    }

    const raw = Buffer.from(await item.arrayBuffer());
    let extractedText='';
    const parser= new PDFParse({data:raw});

    if(item.type=='application/pdf'){
        extractedText=(await parser.getText()).text;
        await parser.destroy()
    }else if(item.type.startsWith('image/')){
        const worker=await createWorker('eng');
        const {data}=await worker.recognize(raw)
        extractedText=data.text;
        await worker.terminate();
    }else{
      return NextResponse.json({message:"Unsupported File Type"})
    }
     const normalizedText=extractedText.toLowerCase().replace(/\s+/g,' ')
   // await writeFile(path.join(process.cwd(), "public/uploads", newName),raw);
     
     const [data] = await pool.query<useRow[]>("SELECT * FROM users WHERE uuid=? LIMIT 1", [uuid]);
     const user=data[0];
     console.log(user.blood_group);
      
     const bloodGroup=user.blood_group?.toLowerCase().trim();
     const name=user.name?.toLowerCase().trim();

    await mkdir(uploadDir, { recursive: true });
    const buffer = Buffer.from(await item.arrayBuffer());
    // Resize to max 1200px width (maintaining aspect ratio) & compress to WebP
    // const optimizedBuffer = await sharp(buffer)
    //   .resize({ width: 600, withoutEnlargement: true })
    //   .webp({ quality: 100 })
    //   .toBuffer();

    await writeFile(newFilePath, buffer);

     const isMatch = Boolean(name && bloodGroup) && normalizedText.includes(name) && normalizedText.includes(bloodGroup)
     if(isMatch){
       pool.query('UPDATE users SET verify=? WHERE uuid=?',[1,uuid])
       return NextResponse.json({ message: "Verification Updated successful,"},{ status: 200 });
     }
    return NextResponse.json({ message: "User added successfully", uuid }, { status: 200 });
  } catch (error) {
    console.error("Error adding user:", error);
    return NextResponse.json({ message: "Failed to add user" }, { status: 500 });
  }
};
     