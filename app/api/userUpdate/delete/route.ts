import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import type {ResultSetHeader, RowDataPacket} from "mysql2";

export const GET = async (request: NextRequest) => {
 
 
  //const data = await request.json();
  //const {uuid,password,}= data;
  const searchParams=request.nextUrl.searchParams;
  const phone=searchParams.get('phone')?.toString();
  const contact_number=phone?.startsWith(' ')? `+${phone.trim()}`:phone;
  
 // const last_log_date = new Date().toISOString().slice(0, 19).replace('T', '');

  if(!phone){
    return NextResponse.json({message:"Phone Not Found"})
  }
  const connection = await pool.getConnection();

  try {
        const [result] = await connection.query<(RowDataPacket & {uuid:string})[]>('SELECT * FROM users WHERE contact_number=? LIMIT 1',[contact_number])
        const user = result[0];

        if(!user){
          return NextResponse.json({Message:"User Doesn\'t Exists"})
        }
        await connection.beginTransaction();

        await connection.query<ResultSetHeader>('DELETE FROM request WHERE donor_id=?',[result[0]?.uuid]);
        await connection.query('DELETE FROM donations WHERE donor_id=?',[result[0]?.uuid]);
        await connection.query('DELETE FROM users WHERE uuid=? LIMIT 1',[result[0]?.uuid]);
        
        await connection.commit();

        return NextResponse.json({'Message':result[0]?.uuid,status:"user removed"},{ status: 200 });

  
  } catch (error) {
    await connection.rollback()
      console.error("Error during login:", error);
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 });
    
  }finally{
    connection.release()
  }

};
