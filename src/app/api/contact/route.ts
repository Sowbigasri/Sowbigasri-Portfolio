// API route for handling contact form submissions
// File: src/app/api/contact/route.ts

import { NextRequest, NextResponse } from 'next/server';

interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Simple in-memory storage (replace with database in production)
const contactSubmissions: ContactData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ContactData = await request.json();

    // Validate input
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Store submission (in production, save to database)
    contactSubmissions.push({
      ...body,
      // timestamp would be added here
    });

    // Here you would typically:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Send notification to you

    // Example: Send email via service like SendGrid, Mailgun, etc.
    // await sendEmail({
    //   to: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    //   subject: `New Portfolio Contact: ${body.subject}`,
    //   html: `<p>Name: ${body.name}</p><p>Email: ${body.email}</p><p>Message: ${body.message}</p>`,
    // });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for reaching out! I will get back to you soon.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Optional: Get all submissions (protected endpoint in production)
  return NextResponse.json(contactSubmissions);
}
