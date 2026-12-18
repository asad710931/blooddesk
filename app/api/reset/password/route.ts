import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export const POST = async (request: NextRequest) => {
 
 
  const data = await request.json();
  const {uuid,password,}= data;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');
  try {
    if(password && password!=='' && password.length>=6){
        const password_hash = await bcrypt.hash(password,10);
        pool.query('UPDATE users SET password_hash=? WHERE uuid=?',[password_hash,uuid])
        return NextResponse.json({ message: "Password changed successful"},{ status: 200 });
      }else{
        return NextResponse.json({ message: "Password changed Failed"}, { status: 400 });

      }
  
  } catch (error) {
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }

};
