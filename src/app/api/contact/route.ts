import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

// Define validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(1, 'Message is required'),
});

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate the data
    const validatedData = contactSchema.parse(body);
    
    // Create email transporter using the provided credentials
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: 'fitsumabyu914@gmail.com',
        pass: 'fphe fdli kxnk noni', // App password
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
    
    // Send both emails in parallel
    await Promise.all([
      // 1. Admin notification email to fitsumabyu914@gmail.com
      transporter.sendMail({
        from: `"NorTech Contact Form" <fitsumabyu914@gmail.com>`,
        to: 'fitsumabyu914@gmail.com',
        subject: `New Contact Form Message: ${validatedData.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #4338ca; margin-bottom: 10px;">New Contact Form Message</h1>
              <p style="color: #6b7280; font-size: 16px;">Someone has sent you a message through your website</p>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Contact Information</h2>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Name</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${validatedData.name}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Email</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.email}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Date Submitted</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${currentDate}</p>
              </div>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Message</h2>
              <div style="background-color: white; padding: 15px; border-radius: 6px; border-left: 4px solid #4338ca;">
                <p style="margin: 0; color: #111827; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${validatedData.message}</p>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; font-size: 14px;">This is an automated message from the NorTech contact form system.</p>
            </div>
          </div>
        `,
      }),
      
      // 2. Admin notification email to info@blync.io
      transporter.sendMail({
        from: `"NorTech Contact Form" <fitsumabyu914@gmail.com>`,
        to: 'info@blync.io',
        subject: `New Contact Form Message: ${validatedData.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #4338ca; margin-bottom: 10px;">New Contact Form Message</h1>
              <p style="color: #6b7280; font-size: 16px;">Someone has sent you a message through your website</p>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Contact Information</h2>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Name</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${validatedData.name}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Email</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.email}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Date Submitted</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${currentDate}</p>
              </div>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Message</h2>
              <div style="background-color: white; padding: 15px; border-radius: 6px; border-left: 4px solid #4338ca;">
                <p style="margin: 0; color: #111827; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${validatedData.message}</p>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; font-size: 14px;">This is an automated message from the NorTech contact form system.</p>
            </div>
          </div>
        `,
      }),
      
      // 3. Confirmation email to the sender
      transporter.sendMail({
        from: `"NorTech" <fitsumabyu914@gmail.com>`,
        to: validatedData.email,
        subject: 'Thank you for your message! 📧',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background: linear-gradient(to bottom, #ffffff, #f8f9ff);">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="background: linear-gradient(135deg, #4338ca, #a78bfa); padding: 15px; border-radius: 15px; margin-bottom: 25px;">
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700;">Message Received!</h1>
              </div>
              <p style="color: #4338ca; font-size: 18px; font-weight: 500;">Dear ${validatedData.name},</p>
              <p style="color: #6b7280; font-size: 17px; line-height: 1.7;">
                Thank you for reaching out to us! We've received your message and will get back to you soon.
              </p>
            </div>
            
            <div style="background-color: #f9fafb; padding: 25px; border-radius: 12px; margin-bottom: 30px; border-left: 4px solid #4338ca;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">Your Message</h2>
              <div style="background-color: white; padding: 15px; border-radius: 8px; margin-top: 15px;">
                <p style="margin: 0; color: #111827; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${validatedData.message}</p>
              </div>
            </div>
            
            <div style="background-color: #efeffb; padding: 25px; border-radius: 12px; margin-bottom: 30px;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">What Happens Next?</h2>
              <ul style="color: #6b7280; font-size: 16px; line-height: 1.8; padding-left: 20px;">
                <li style="margin-bottom: 10px;">Our team will <span style="color: #4338ca; font-weight: 600;">review your message</span> within 24 hours</li>
                <li style="margin-bottom: 10px;">We'll send you a <span style="color: #4338ca; font-weight: 600;">detailed response</span> addressing your inquiry</li>
                <li style="margin-bottom: 10px;">If needed, we'll schedule a <span style="color: #4338ca; font-weight: 600;">follow-up call</span> to discuss your project</li>
                <li>We're committed to providing you with the best possible service</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #111827; font-size: 18px; font-weight: 600;">Need immediate assistance?</p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                Reply to this email or contact us at <a href="mailto:fitsumabyu914@gmail.com" style="color: #4338ca; text-decoration: none; font-weight: 600;">fitsumabyu914@gmail.com</a>
              </p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                We appreciate you choosing NorTech for your project needs!
              </p>
              <p style="color: #4338ca; font-weight: 600; font-size: 18px; margin-top: 25px;">
                Best regards,<br>
                The NorTech Team
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
              <p style="color: #6b7280; font-size: 14px;">
                &copy; ${new Date().getFullYear()} NorTech. All rights reserved.
              </p>
              <p style="color: #6b7280; font-size: 14px;">
                This is an automated confirmation, but a real person will respond to your message!
              </p>
            </div>
          </div>
        `,
      }),
    ]);
    
    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: 'Message sent successfully' 
    });
  } catch (error) {
    console.error('Error processing contact form:', error);
    
    // Determine if it's a validation error
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Validation error', 
          errors: error.errors 
        },
        { status: 400 }
      );
    }
    
    // Generic error response
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to send message. Please try again later.' 
      },
      { status: 500 }
    );
  }
} 