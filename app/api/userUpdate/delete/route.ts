import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import type {RowDataPacket} from "mysql2";

export const GET = async (request: NextRequest) => {
 
 
  //const data = await request.json();
  //const {uuid,password,}= data;
  const searchParams=request.nextUrl.searchParams;
  const phone=searchParams.get('phone')?.toString();
  const contact_number=phone?.startsWith(' ')? `+${phone.trim()}`:phone;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');

  try {
        const [result]=await pool.query<(RowDataPacket & {uuid:string})[]>('SELECT * FROM users WHERE contact_number=? LIMIT 1',[contact_number])
        
        pool.query('DELETE FROM request WHERE donor_id=?',[result[0]?.uuid]);
        pool.query('DELETE FROM donations WHERE donor_id=?',[result[0]?.uuid]);
        pool.query('DELETE FROM users WHERE uuid=? LIMIT 1',[result[0]?.uuid]);
         console.log((result[0]?.uuid))
        return NextResponse.json({'Message':result[0]?.uuid},{ status: 200 });

  
  } catch (error) {
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }

};
