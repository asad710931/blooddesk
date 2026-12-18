import {NextResponse, NextRequest} from "next/server";
import {cookies} from "next/headers";
import pool from "@/lib/db";

export const POST = async (request:NextRequest) => {
    const cookieStore = await cookies();
    const user_id = cookieStore.get('uuid')?.value;
    if (!user_id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const cleanUuid = user_id.replace(/^"|"$/g, '')

    const data = await request.json();
    const {hospital,donation_type,donated_to,amount,donated_at} = data;
    const donations_type = donation_type.trim();
    //const raws= await pool.query('SELECT uuid FROM users WHERE uuid=?',[user_id]);

    const result = await pool.query('INSERT INTO donations (donor_id, donation_type, place_of_donation, donated_to, amount, donated_at) VALUES (?, ?, ?, ?, ?,?)',
         [user_id, donations_type, hospital, donated_to, amount, donated_at]);

    return NextResponse.json({message: 'Donation record created successfully', result});
}
export const GET = async (request: NextRequest) => {
      const fetchDest = request.headers.get("sec-fetch-dest");
  const acceptHeader = request.headers.get("accept") || "";

  if (fetchDest === "document" || acceptHeader.includes("text/html")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
    const cookieStore = await cookies();
    const user_id = cookieStore.get('uuid')?.value;
  try {
    if (!user_id) {
      return NextResponse.json([], { status: 400 });
    }
    const [rows] = await pool.query("SELECT * FROM donations WHERE donor_id = ?  ORDER BY added_at DESC", [user_id]);
    return NextResponse.json(rows, { status: 200 });
  }   catch (error) {
    console.error("Error retrieving donations:", error);
    return NextResponse.json({ message: "Failed to retrieve donations" }, { status: 500 });
  }             
}   



export const UPDATE = async (request: NextRequest) => {
    const data = await request.json();
    const { id, donation_type, place_of_donation, donated_to, amount } = data;

    if (!id) {
        return NextResponse.json({ error: 'Missing donation id' }, { status: 400 });
    }       
    try {
        const [result] = await pool.query(
            'UPDATE donations SET donation_type = ?, place_of_donation = ?, donated_to = ?, amount = ? WHERE id = ?',
            [donation_type, place_of_donation, donated_to, amount, id]
        );
        return NextResponse.json({ message: 'Donation record updated successfully', result });
    } catch (error) {
        console.error("Error updating donation:", error);
        return NextResponse.json({ error: "Failed to update donation" }, { status: 500 });
    }
};
