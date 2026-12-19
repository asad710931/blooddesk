import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import { RowDataPacket } from "mysql2";

interface useRow extends RowDataPacket{
  id:number;
  contact_number:string;
}

export const POST = async (request: NextRequest) => {
  const data = await request.json();
  const city = request.headers.get("x-vercel-ip-city") || "";
  const state = request.headers.get("x-vercel-ip-country-region") || "";
  const country = request.headers.get("x-vercel-ip-country") || "";
 // const latitude = request.headers.get("x-vercel-ip-latitude") || "";
 // const longitude = request.headers.get("x-vercel-ip-longitude") || "";
  console.log(data);
  const { name, contact_number, blood_group, password,latitude,longitude } = data;

  try {

    const [rows] = await pool.query<useRow[]>("SELECT * FROM users WHERE contact_number=? LIMIT 1", [contact_number]);

    if(rows.length > 0){
      return NextResponse.json({message:"This Number is Already in used"},{status:409})
    }

    const uuid = uuidv4(); // Generate a unique ID for the new user
    const hashedPassword = await bcrypt.hash(password, 10); // Hash the password
    
    const [result] = await pool.query("INSERT INTO users (uuid, name, contact_number, blood_group, password_hash,city,state,country,latitude,longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [uuid, name, contact_number, blood_group, hashedPassword,city,state,country,latitude,longitude]
    );
    return NextResponse.json({ message: "User added successfully", uuid }, { status: 200 });
  } catch (error) {
    console.error("Error adding user:", error);
    return NextResponse.json({ message: "Failed to add user" }, { status: 500 });
  }
};
     
