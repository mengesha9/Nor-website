import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

// Define validation schema
const partnerLeadSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional().default(""),
  villaLocation: z.string().min(1, 'Villa location is required'),
  villaDetails: z.string().optional().default(""),
  marketingConsent: z.boolean().default(false),
});

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate the data
    const validatedData = partnerLeadSchema.parse(body);
    
    // Create email transporter (only using EMAIL_USER and EMAIL_PASS from env)
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_PASS || '',
      },
    });
    
    // Send both emails in parallel
    await Promise.all([
      // 1. Admin notification email
      transporter.sendMail({
        from: `"The Villa List" <${process.env.EMAIL_USER}>`,
        to: 'fitsumabyu914@gmail.com',
        subject: `New Partner Lead: ${validatedData.name} - ${validatedData.villaLocation}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #4338ca; margin-bottom: 10px;">New Partner Lead</h1>
              <p style="color: #6b7280; font-size: 16px;">A villa owner has requested to become a partner</p>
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
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Phone</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.phone || 'Not provided'}</p>
              </div>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Property Details</h2>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Location</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${validatedData.villaLocation}</p>
              </div>
              
              <div>
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Additional Details</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.villaDetails || 'Not provided'}</p>
              </div>
            </div>
            
            <div style="margin-bottom: 20px;">
              <p style="margin: 0; color: #6b7280; font-size: 14px;">Marketing Consent</p>
              <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.marketingConsent ? 'Yes' : 'No'}</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; font-size: 14px;">This is an automated message from The Villa List partner request system.</p>
            </div>
          </div>
        `,
      }),
      
      // 2. Emotionally engaging confirmation email to the lead
      transporter.sendMail({
        from: `"The Villa List" <${process.env.EMAIL_USER}>`,
        to: validatedData.email,
        subject: 'Your journey with The Villa List begins now!',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background: linear-gradient(to bottom, #ffffff, #f8f9ff);">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="background: linear-gradient(135deg, #4338ca, #a78bfa); padding: 15px; border-radius: 15px; margin-bottom: 25px;">
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700;">Welcome to the Villa List Family!</h1>
              </div>
              <p style="color: #4338ca; font-size: 18px; font-weight: 500;">Dear ${validatedData.name},</p>
              <p style="color: #6b7280; font-size: 17px; line-height: 1.7;">
                We're absolutely <span style="color: #4338ca; font-weight: 600;">thrilled</span> that you've taken this first step in sharing your beautiful property with our discerning travelers.
              </p>
            </div>
            
            <div style="background-color: #f9fafb; padding: 25px; border-radius: 12px; margin-bottom: 30px; border-left: 4px solid #4338ca;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">Your Vision Matters to Us</h2>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.8;">
                Every property tells a unique story, and we can't wait to hear yours. Your villa in <span style="color: #4338ca; font-weight: 600;">${validatedData.villaLocation}</span> sounds incredible, and we're excited to help showcase its magic to the world.
              </p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.8; margin-bottom: 0;">
                This isn't just a business partnership—it's the beginning of a journey where we celebrate extraordinary spaces and the passionate owners behind them.
              </p>
            </div>
            
            <div style="background-color: #efeffb; padding: 25px; border-radius: 12px; margin-bottom: 30px;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">What's Happening Now?</h2>
              <ul style="color: #6b7280; font-size: 16px; line-height: 1.8; padding-left: 20px;">
                <li style="margin-bottom: 10px;">Our dedicated partner team is <span style="color: #4338ca; font-weight: 600;">personally reviewing</span> your information</li>
                <li style="margin-bottom: 10px;">We'll reach out within 48 hours to schedule a <span style="color: #4338ca; font-weight: 600;">one-on-one consultation</span></li>
                <li style="margin-bottom: 10px;">Together, we'll craft a strategy to showcase your property in its best light</li>
                <li>Your success is our priority—we're here to support you every step of the way</li>
              </ul>
            </div>
            
            <div style="padding: 25px; border-radius: 12px; margin-bottom: 30px; text-align: center; background-color: #f9fafb;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">Why Our Partners Love Us</h2>
              <div style="display: inline-block; text-align: center; margin: 15px; width: 90%;">
                <div style="font-size: 36px; margin-bottom: 10px;">✨</div>
                <p style="color: #4338ca; font-weight: 600; margin: 0 0 5px 0;">Personalized Support</p>
                <p style="color: #6b7280; font-size: 14px; margin: 0;">Your dedicated account manager is just a call away</p>
              </div>
              <div style="display: inline-block; text-align: center; margin: 15px; width: 90%;">
                <div style="font-size: 36px; margin-bottom: 10px;">🌟</div>
                <p style="color: #4338ca; font-weight: 600; margin: 0 0 5px 0;">Global Visibility</p>
                <p style="color: #6b7280; font-size: 14px; margin: 0;">Connect with travelers seeking exceptional experiences</p>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #111827; font-size: 18px; font-weight: 600;">Have questions while you wait?</p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                Reach out anytime at <a href="mailto:partner@thevillalist.com" style="color: #4338ca; text-decoration: none; font-weight: 600;">partner@thevillalist.com</a>
              </p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                We're so excited to have you join our community of extraordinary properties!
              </p>
              <p style="color: #4338ca; font-weight: 600; font-size: 18px; margin-top: 25px;">
                Warm regards,<br>
                The Villa List Team
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
              <p style="color: #6b7280; font-size: 14px;">
                &copy; ${new Date().getFullYear()} The Villa List. All rights reserved.
              </p>
              <p style="color: #6b7280; font-size: 14px;">
                This is an automated message, but a real person will be in touch soon!
              </p>
            </div>
          </div>
        `,
      }),
    ]);
    
    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: 'Partner lead submitted successfully' 
    });
  } catch (error) {
    console.error('Error processing partner lead:', error);
    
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
        message: 'Failed to process your request. Please try again later.' 
      },
      { status: 500 }
    );
  }
} 