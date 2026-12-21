import { NextRequest, NextResponse } from "next/server";
import { createElement } from "react";
import pool from "@/lib/db";
import { Resend } from "resend";
import EmailTemplate from "@/app/components/emailTemplate";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

interface UserRow extends RowDataPacket {
  uuid: string;
  name: string;
  email: string;
  contact_number: string;
}

export const POST = async (request: NextRequest) => {
  const data = await request.json();
  const { contact_number, email } = data;

  try {
    const emailClean = email?.trim().toLowerCase() || '';
    const ContactClean = contact_number?.trim() || '';
    const queryField = emailClean ? 'email' : 'contact_number';
    const queryValue = emailClean || ContactClean;

    const [rows] = await pool.query<UserRow[]>(
      `SELECT * FROM users WHERE ${queryField}=?`,
      [queryValue]
    );

    if (Array.isArray(rows) && rows.length > 0) {
      const user = rows[0];

      await pool.query<ResultSetHeader>(
        'INSERT INTO passRec (uuid,name,contact_number,email) VALUES(?, ?, ?, ?)',
        [
          user.uuid || '',
          user.name || '',
          user.contact_number || '',
          user.email || '',
        ]
      );

      if (emailClean) {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
          console.error("Missing RESEND_API_KEY in environment variables");
          return NextResponse.json(
            { message: "Server email configuration error" },
            { status: 500 }
          );
        }

        // Initialize Resend inside the request after verifying the key exists
        const resend = new Resend(apiKey);

        const { data: emailData, error } = await resend.emails.send({
          from: 'onboarding@resend.dev',
          to: 'asad710931@gmail.com', // Remember to change to user.email once domain is verified
          subject: "Request for Password Change",
          react: createElement(EmailTemplate, {
            name: user.name,
            uuid: user.uuid,
          }),
        });

        if (error) {
          console.error("Resend API Error:", error);
          return NextResponse.json({ message: error.message, error }, { status: 400 });
        }

        return NextResponse.json(emailData, { status: 200 });
      }

      return NextResponse.json({ message: "Request successful" }, { status: 200 });
    } else {
      const notFoundMsg = email ? "This email doesn't exist" : "This contact number doesn't exist";
      return NextResponse.json({ message: notFoundMsg }, { status: 401 });
    }
  } catch (error: any) {
    console.error("Password recovery error:", error);
    return NextResponse.json(
      { 
        message: "Request Failed", 
        error: error?.message || String(error),
        code: error?.code 
      }, 
      { status: 500 }
    );
  }
};
