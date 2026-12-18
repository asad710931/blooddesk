import {NextRequest, NextResponse} from "next/server";
import pool from "@/lib/db";
import { cookies } from "next/headers";
import { RowDataPacket } from "mysql2";
import { request } from "https";

interface useRow extends RowDataPacket{
  filter:string
}
export const POST = async (request: NextRequest) => {
  const data = await request.json();
  const { filter,lat,long } = data;
  console.log(data)

  const user_id =(await cookies()).get('uuid')?.value
 try {
    const [user] = await pool.query<(RowDataPacket & {latitude:Number,longitude:Number,state:string,country:string })[]>("SELECT * FROM users WHERE uuid=? LIMIT 1",[user_id]);
   
    if(filter==='default'){
      const [rows] = await pool.query("SELECT * FROM users WHERE visibility='yes' AND active='1' ORDER BY created_at DESC LIMIT 100");
      return NextResponse.json(rows, { status: 200 });
    }
    if (!user_id && filter=='nearest'){
      const [rows] = await pool.query("SELECT *, (ST_Distance_Sphere(POINT(longitude, latitude),POINT(?, ?))/1000) as distance_km FROM users WHERE visibility='yes' AND active='1' HAVING distance_km <= ? ORDER BY distance_km ASC LIMIT 200",[long,lat,50]);
      return NextResponse.json(rows, { status: 200 });
    }

    if(filter==='nearest'){
      const [rows] = await pool.query("SELECT *, (ST_Distance_Sphere(POINT(longitude, latitude),POINT(?, ?))/1000) as distance_km FROM users WHERE visibility='yes' AND active='1' HAVING distance_km <= ? ORDER BY distance_km ASC LIMIT 200",[long,lat,50]);
      return NextResponse.json(rows, { status: 200 });
    }else if(filter==='all'){
      const [rows] = await pool.query("SELECT * FROM users WHERE visibility='yes' AND active='1' AND country=? ORDER BY created_at DESC LIMIT 100",[user[0]?.country]);
      return NextResponse.json(rows, { status: 200 });
    }else if(filter==='state'){
      const [rows] = await pool.query("SELECT * FROM users WHERE visibility='yes' AND active='1' AND country=? AND state=? ORDER BY created_at DESC LIMIT 100",[user[0]?.country,user[0]?.state]);
      return NextResponse.json(rows, { status: 200 });
    }else{
      const [rows] = await pool.query("SELECT * FROM users WHERE visibility='yes' AND active='1' ORDER BY created_at DESC LIMIT 100");
      return NextResponse.json(rows, { status: 200 });
    }
  } 
  catch (error) {
    console.error("Error retrieving users:", error);
    return NextResponse.json({ message: "Failed to retrieve users" }, { status: 500 });
  }             
};

export const GET = async (request: NextRequest) => {
  // const fetchDest = request.headers.get("sec-fetch-dest");
  // const acceptHeader = request.headers.get("accept") || "";

  // if (fetchDest === "document" || acceptHeader.includes("text/html")) {
  //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  // }
  try {
    const [rows] = await pool.query("SELECT * FROM users ORDER BY created_at DESC");
    return NextResponse.json(rows, { status: 200 });
  }         catch (error) {
    console.error("Error retrieving users:", error);
    return NextResponse.json({ message: "Failed to retrieve users" }, { status: 500 });
  }             
}               