import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, formTitle, formDescription } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    // Setup Nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER || "fitsumabyu914@gmail.com", 
        pass: process.env.EMAIL_PASS || "wtqi bcnf isnv eksf", 
      },
    });

    // Current date for email
    const currentDate = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Determine email subject based on form title
    const formContext = formTitle || "Contact Form";
    let emailSubject = `Thank You for Contacting The Villa List! 🌴`;
    if (formTitle && formTitle.toLowerCase().includes("offer")) {
      emailSubject = `Exclusive Villa Offers from The Villa List 🌴`;
    } else if (formTitle && formTitle.toLowerCase().includes("connect")) {
      emailSubject = `Thank You for Connecting with The Villa List 🌴`;
    }

    // Send confirmation email to the user
    await transporter.sendMail({
      from: `"The Villa List" <info@thevillalist.com>`,
      to: email,
      subject: emailSubject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #4CAF50;">Thank You for Connecting with Us, ${name}!</h2>
          <p>We're thrilled that you've reached out to The Villa List. We've received your information and our team will be in touch soon.</p>
          
          ${formTitle ? `<p><strong>Re: ${formTitle}</strong></p>` : ''}
          
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #2196F3;">What to Expect Next</h3>
            <ul>
              <li>A personalized response from our villa specialists</li>
              <li>Tailored recommendations based on your preferences</li>
              <li>Assistance with any questions you might have</li>
              <li>Exclusive offers for our luxury properties</li>
            </ul>
          </div>
          <p>If you have any immediate questions or need assistance, please don't hesitate to contact our support team.</p>
          <p><strong>WhatsApp Support:</strong> +61 2 7912 2347</p>
          <p style="color: #888;">Best Regards,</p>
          <p style="color: #888;">The Villa List Team</p>
        </div>
      `,
    });

    // Send notification email to admin3'
    await transporter.sendMail({
      from: `"The Villa List" <fitsumabyu914@gmail.com>`,
      to: "fitsumabyu914@gmail.com",
      subject: `🔔 New Form Submission: ${formTitle || "Contact Form"}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #F44336;">New Contact Form Submission</h2>
          <p><strong>Form:</strong> ${formTitle || "Contact Form"}</p>
          <p><strong>Details:</strong></p>
          <ul style="list-style: none; padding: 0;">
            <li><strong>Name:</strong> ${name}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Date Submitted:</strong> ${currentDate}</li>
          </ul>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #2196F3;">Form Context</h3>
            <p><strong>Form Title:</strong> ${formTitle || "Not specified"}</p>
            <p><strong>Form Description:</strong> ${formDescription || "Not specified"}</p>
            <p>This information was submitted through a contact form popup on the website.</p>
          </div>
          <p style="color: #888;">The Villa List System</p>
        </div>
      `,
    });

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Information received successfully and confirmation emails sent"
    });
  } catch (error) {
    console.error("Error processing form submission:", error);
    return NextResponse.json(
      { error: "Failed to process your request" },
      { status: 500 }
    );
  }
} 