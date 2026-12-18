import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import pool from "@/lib/db";



export const POST = async (request: NextRequest) => {
  const data = await request.json();
  const {uuid}= data;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');
  try {
    if(!uuid){
        return NextResponse.json({ message: "Invalid user ID"}, { status: 400 });
      }

    const [rows] = await pool.query("SELECT * FROM users WHERE uuid=? LIMIT 1", [uuid]);
       // console.log("User found:", rows[0]);
    return NextResponse.json({ isLoggedIn: true, data: rows }, { status: 200 });
      
  
  } catch (error) {
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }

};