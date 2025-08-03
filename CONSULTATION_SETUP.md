# Consultation Booking System Setup

## Overview
This consultation booking system allows clients to book consultation sessions with your team. It includes:

- Multi-step booking form with validation
- Email notifications (admin + client confirmation)
- Database storage for consultation records
- Production-ready error handling

## Features

### Frontend (ConsultationBooking.tsx)
- **Step 1**: Contact information and project type selection
- **Step 2**: Date and time selection with custom calendar
- **Validation**: Real-time form validation
- **UI**: Modern, responsive design with smooth transitions

### Backend (API Route)
- **Validation**: Zod schema validation for all inputs
- **Email**: Dual email system (admin notification + client confirmation)
- **Database**: Prisma ORM with PostgreSQL
- **Error Handling**: Comprehensive error handling and logging

## Environment Variables Required

Create a `.env.local` file with:

```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/your_database"

# Email Configuration (Gmail with App Password)
EMAIL_USER="fitsumabyu914@gmail.com"
EMAIL_PASS="fphe fdli kxnk noni"

# Application Configuration
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Database Setup

1. **Install Prisma CLI** (if not already installed):
   ```bash
   npm install -g prisma
   ```

2. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

3. **Create Database Migration**:
   ```bash
   npx prisma migrate dev --name add-consultation-model
   ```

4. **Push Schema to Database** (if migration fails):
   ```bash
   npx prisma db push
   ```

## Email Configuration

The system uses Gmail SMTP with an App Password:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. **Use the generated password** in EMAIL_PASS

## API Endpoints

### POST /api/consultancy-request

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Example Corp",
  "phone": "+1234567890",
  "projectTypes": ["web-app", "mobile-app"],
  "consultationDate": "2024-01-15T10:00:00.000Z",
  "preferredTime": "10:00 AM",
  "message": "Additional project details..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Consultation booked successfully"
}
```

## Database Schema

```sql
model Consultation {
  id              String   @id @default(cuid())
  name            String
  email           String
  company         String?
  phone           String?
  projectTypes    String[]
  consultationDate DateTime
  preferredTime   String
  message         String?
  status          String   @default("scheduled")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@map("consultations")
}
```

## Production Deployment

### 1. Environment Setup
- Set all required environment variables in your production environment
- Use a production database (e.g., PostgreSQL on Vercel, Railway, or AWS)

### 2. Email Configuration
- Consider using a transactional email service like SendGrid or Resend for better deliverability
- Update the email configuration in the API route

### 3. Rate Limiting
- Implement rate limiting to prevent abuse
- Consider using libraries like `express-rate-limit` or Vercel's built-in rate limiting

### 4. Monitoring
- Set up error monitoring (e.g., Sentry)
- Monitor email delivery rates
- Track consultation booking metrics

## Security Considerations

1. **Input Validation**: All inputs are validated using Zod schemas
2. **Email Security**: Uses Gmail's secure SMTP with App Password
3. **Database Security**: Uses parameterized queries via Prisma
4. **Error Handling**: Sensitive information is not exposed in error messages

## Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Check DATABASE_URL format
   - Ensure database is running and accessible

2. **Email Sending Failed**:
   - Verify Gmail App Password is correct
   - Check if 2FA is enabled on Gmail account
   - Ensure EMAIL_USER and EMAIL_PASS are set correctly

3. **Prisma Client Error**:
   - Run `npx prisma generate` after schema changes
   - Restart development server

### Debug Mode

To enable debug logging, add to your environment:
```env
DEBUG=prisma:*
```

## Support

For issues or questions:
- Check the console logs for detailed error messages
- Verify all environment variables are set correctly
- Ensure database migrations are applied 