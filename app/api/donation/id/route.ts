import {NextResponse,NextRequest} from "next/server";
import pool from "@/lib/db";

export const POST = async (request:NextRequest) => {
    const data = await request.json();
    const {donor_id, donation_type, place_of_donation, donated_to, amount} = data;
    const result = await pool.query('INSERT INTO donations (donor_id, donation_type, place_of_donation, donated_to, amount) VALUES (?, ?, ?, ?, ?)',
         [donor_id, donation_type, place_of_donation, donated_to, amount]);

    return NextResponse.json({message: 'Donation record created successfully', result});
}

const getDonations = async (donor_id: string) => {
    const [rows] = await pool.query('SELECT * FROM donations WHERE donor_id = ?', [donor_id]);
    return rows;
};

export const GET = async (request: NextRequest) => {
    const { searchParams } = new URL(request.url);
    const donor_id = searchParams.get('donor_id');

    if (!donor_id) {
        return NextResponse.json({ error: 'Missing donor_id parameter' }, { status: 400 });
    }

    try {
        const donations = await getDonations(donor_id);
        return NextResponse.json({ donations });
    } catch (error) {
        console.error("Error fetching donations:", error);
        return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
    }
};