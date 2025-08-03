import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Define validation schema for consultation booking
const consultationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional().default(""),
  phone: z.string().optional().default(""),
  projectTypes: z.array(z.string()).min(1, 'At least one project type must be selected'),
  consultationDate: z.string().min(1, 'Consultation date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  message: z.string().optional().default(""),
});

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate the data
    const validatedData = consultationSchema.parse(body);
    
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

    // Format the consultation date for display
    const consultationDate = new Date(validatedData.consultationDate);
    const formattedDate = consultationDate.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    
    // Save consultation to database (if database is available)
    let savedConsultation = null;
    try {
      savedConsultation = await prisma.consultation.create({
        data: {
          name: validatedData.name,
          email: validatedData.email,
          company: validatedData.company,
          phone: validatedData.phone,
          projectTypes: validatedData.projectTypes,
          consultationDate: consultationDate,
          preferredTime: validatedData.preferredTime,
          message: validatedData.message,
        },
      });
      console.log('Consultation saved to database:', savedConsultation.id);
    } catch (dbError) {
      console.warn('Database save failed, but continuing with email sending:', dbError);
      // Continue with email sending even if database save fails
    }
    
    // Send both emails in parallel
    await Promise.all([
      // 1. Admin notification email to fitsumabyu914@gmail.com
      transporter.sendMail({
        from: `"NorTech Consultations" <fitsumabyu914@gmail.com>`,
        to: 'fitsumabyu914@gmail.com',
        subject: `New Consultation Booking: ${validatedData.name} - ${formattedDate}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #4338ca; margin-bottom: 10px;">New Consultation Booking</h1>
              <p style="color: #6b7280; font-size: 16px;">A client has booked a consultation session</p>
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
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Company</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.company || 'Not provided'}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Phone</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.phone || 'Not provided'}</p>
              </div>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Consultation Details</h2>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Date</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${formattedDate}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Time</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${validatedData.preferredTime}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Project Types</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.projectTypes.join(', ')}</p>
              </div>
              
              ${validatedData.message ? `
              <div>
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Additional Message</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.message}</p>
              </div>
              ` : ''}
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; font-size: 14px;">This is an automated message from the NorTech consultation booking system.</p>
            </div>
          </div>
        `,
      }),
      
      // 2. Admin notification email to info@blync.io
      transporter.sendMail({
        from: `"NorTech Consultations" <fitsumabyu914@gmail.com>`,
        to: 'info@blync.io',
        subject: `New Consultation Booking: ${validatedData.name} - ${formattedDate}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #4338ca; margin-bottom: 10px;">New Consultation Booking</h1>
              <p style="color: #6b7280; font-size: 16px;">A client has booked a consultation session</p>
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
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Company</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.company || 'Not provided'}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Phone</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.phone || 'Not provided'}</p>
              </div>
            </div>
            
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #111827; margin-top: 0;">Consultation Details</h2>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Date</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${formattedDate}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Time</p>
                <p style="margin: 0; color: #111827; font-size: 16px; font-weight: bold;">${validatedData.preferredTime}</p>
              </div>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Project Types</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.projectTypes.join(', ')}</p>
              </div>
              
              ${validatedData.message ? `
              <div>
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Additional Message</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.message}</p>
              </div>
              ` : ''}
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; font-size: 14px;">This is an automated message from the NorTech consultation booking system.</p>
            </div>
          </div>
        `,
      }),
      
      // 2. Confirmation email to the client
      transporter.sendMail({
        from: `"NorTech Consultations" <fitsumabyu914@gmail.com>`,
        to: validatedData.email,
        subject: 'Your consultation is confirmed! 🎉',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background: linear-gradient(to bottom, #ffffff, #f8f9ff);">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="background: linear-gradient(135deg, #4338ca, #a78bfa); padding: 15px; border-radius: 15px; margin-bottom: 25px;">
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700;">Consultation Confirmed!</h1>
              </div>
              <p style="color: #4338ca; font-size: 18px; font-weight: 500;">Dear ${validatedData.name},</p>
              <p style="color: #6b7280; font-size: 17px; line-height: 1.7;">
                We're excited to confirm your consultation with our expert team! 🚀
              </p>
            </div>
            
            <div style="background-color: #f9fafb; padding: 25px; border-radius: 12px; margin-bottom: 30px; border-left: 4px solid #4338ca;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">Your Consultation Details</h2>
              
              <div style="margin-bottom: 20px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Date & Time</p>
                <p style="margin: 0; color: #111827; font-size: 18px; font-weight: bold;">${formattedDate} at ${validatedData.preferredTime}</p>
              </div>
              
              <div style="margin-bottom: 20px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Project Types</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.projectTypes.join(', ')}</p>
              </div>
              
              ${validatedData.company ? `
              <div style="margin-bottom: 20px;">
                <p style="margin: 0; color: #6b7280; font-size: 14px;">Company</p>
                <p style="margin: 0; color: #111827; font-size: 16px;">${validatedData.company}</p>
              </div>
              ` : ''}
            </div>
            
            <div style="background-color: #efeffb; padding: 25px; border-radius: 12px; margin-bottom: 30px;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">What to Expect</h2>
              <ul style="color: #6b7280; font-size: 16px; line-height: 1.8; padding-left: 20px;">
                <li style="margin-bottom: 10px;">A <span style="color: #4338ca; font-weight: 600;">30-minute discovery call</span> to understand your project vision</li>
                <li style="margin-bottom: 10px;">Detailed discussion about your <span style="color: #4338ca; font-weight: 600;">technical requirements</span></li>
                <li style="margin-bottom: 10px;">Custom solution recommendations tailored to your needs</li>
                <li>Clear next steps and project roadmap discussion</li>
              </ul>
            </div>
            
            <div style="padding: 25px; border-radius: 12px; margin-bottom: 30px; text-align: center; background-color: #f9fafb;">
              <h2 style="color: #111827; margin-top: 0; font-size: 22px;">How to Prepare</h2>
              <div style="display: inline-block; text-align: center; margin: 15px; width: 90%;">
                <div style="font-size: 36px; margin-bottom: 10px;">📋</div>
                <p style="color: #4338ca; font-weight: 600; margin: 0 0 5px 0;">Project Overview</p>
                <p style="color: #6b7280; font-size: 14px; margin: 0;">Have a clear idea of what you want to build</p>
              </div>
              <div style="display: inline-block; text-align: center; margin: 15px; width: 90%;">
                <div style="font-size: 36px; margin-bottom: 10px;">🎯</div>
                <p style="color: #4338ca; font-weight: 600; margin: 0 0 5px 0;">Goals & Timeline</p>
                <p style="color: #6b7280; font-size: 14px; margin: 0;">Think about your project goals and timeline</p>
              </div>
              <div style="display: inline-block; text-align: center; margin: 15px; width: 90%;">
                <div style="font-size: 36px; margin-bottom: 10px;">💰</div>
                <p style="color: #4338ca; font-weight: 600; margin: 0 0 5px 0;">Budget Considerations</p>
                <p style="color: #6b7280; font-size: 14px; margin: 0;">Have a budget range in mind</p>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #111827; font-size: 18px; font-weight: 600;">Need to reschedule?</p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                Reply to this email or contact us at <a href="mailto:fitsumabyu914@gmail.com" style="color: #4338ca; text-decoration: none; font-weight: 600;">fitsumabyu914@gmail.com</a>
              </p>
              <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
                We're looking forward to helping bring your vision to life!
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
                This is an automated confirmation, but a real person will be calling you!
              </p>
            </div>
          </div>
        `,
      }),
    ]);
    
    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: 'Consultation booked successfully' 
    });
  } catch (error) {
    console.error('Error processing consultation booking:', error);
    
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
        message: 'Failed to book consultation. Please try again later.' 
      },
      { status: 500 }
    );
  }
} 