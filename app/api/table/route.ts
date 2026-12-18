import {NextRequest,NextResponse} from "next/server";
import pool from "@/lib/db";

export const GET = async (request: NextRequest) => {

try{
    const [result1] = await pool.query(`CREATE TABLE IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    contact_number VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(255) NULL UNIQUE,
    blood_group VARCHAR(3) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    dob DATE NULL,
    password_hash VARCHAR(255) NOT NULL,
    address VARCHAR(255) NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(100) NULL,
    country VARCHAR(100) NULL,
    ip_addr VARCHAR(45) NULL,
    latitude DECIMAL(10,8) NULL,
    longitude DECIMAL(10,8) NULL,
    img_url VARCHAR(255) NULL,
    visibility ENUM('yes', 'no') NOT NULL DEFAULT 'yes',
    verify ENUM('1', '0') NOT NULL DEFAULT '0',
    active ENUM('1', '0') NOT NULL DEFAULT '1',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`);

    return NextResponse.json({ message: "Table Create successfully" }, { status: 200 });

  } catch (error) {
    console.error("Error adding table:", error);
    return NextResponse.json({ message: `Failed to add table ${error}` }, { status: 500 });
  }


};


//   try {
//    // const [result] = await pool.query('CREATE TABLE ?? (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), description TEXT)', ['table_name']);
//     const [result] = await pool.query(`CREATE TABLE IF NOT EXISTS users(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     uuid CHAR(36) NOT NULL UNIQUE,
//     name VARCHAR(255) NOT NULL,
//     contact_number VARCHAR(15) NOT NULL UNIQUE,
//     email VARCHAR(255) NULL UNIQUE,
//     blood_group VARCHAR(3) NOT NULL,
//     gender ENUM('Male', 'Female') NOT NULL,
//     dob DATE NULL,
//     password_hash VARCHAR(255) NOT NULL,
//     address VARCHAR(255) NULL,
//     city VARCHAR(100) NULL,
//     state VARCHAR(100) NULL,
//     country VARCHAR(100) NULL,
//     ip_addr VARCHAR(45) NULL,
//     latitude DECIMAL(10,8) NULL,
//     longitude DECIMAL(10,8) NULL,
//     img_url VARCHAR(255) NULL,
//     visibility ENUM('yes', 'no') NOT NULL DEFAULT 'yes',
//     active ENUM('1', '0') NOT NULL DEFAULT '1',
//     last_login TIMESTAMP NULL,
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// )`);

// console.log("Users table created successfully:");
// const [result1] = await pool.query(`CREATE TABLE IF NOT EXISTS locations(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     donor_id CHAR(36) NOT NULL,
//     latitude DECIMAL(10, 8) NULL,
//     longitude DECIMAL(11, 8) NULL,
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//     FOREIGN KEY (donor_id) REFERENCES users(uuid)
// )`);

// //console.log("Locations table created successfully:");
// const [result2] = await pool.query(`CREATE TABLE IF NOT EXISTS request(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     donor_id CHAR(36) NOT NULL,
//     message TEXT NULL,
//     request_from VARCHAR(47) NULL,
//     contact_number VARCHAR(15) NULL,
//     blood_group VARCHAR(3) NOT NULL,
//     address VARCHAR(255) NULL,
//     state VARCHAR(100) NULL,
//     requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//     FOREIGN KEY (donor_id) REFERENCES users(uuid)
// )`);