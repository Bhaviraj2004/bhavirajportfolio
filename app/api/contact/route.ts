import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getOwnerEmailTemplate } from "@/lib/emails/ownerTemplate";
import { getUserEmailTemplate } from "@/lib/emails/userTemplate";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Configure the transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to you (the portfolio owner)
    const mailToOwner = {
      from: process.env.EMAIL_USER,
      to: "bhaviraj439@gmail.com", // Your email
      subject: `New Contact Form Submission from ${name}`,
      html: getOwnerEmailTemplate(name, email, message),
    };

    // Thank you email to the user who filled the form
    const mailToUser = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Thanks for Reaching Out!`,
      html: getUserEmailTemplate(name, email, message),
    };

    // Send both emails
    await transporter.sendMail(mailToOwner);
    await transporter.sendMail(mailToUser);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
