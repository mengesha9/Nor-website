# Your Software Company Website

A modern, responsive website built with Next.js 13+, TypeScript, and TailwindCSS for a software development and technology consulting company.

## Features

- **Modern Tech Stack**: Built with Next.js 13+, TypeScript, and TailwindCSS
- **Responsive Design**: Optimized for all devices and screen sizes
- **Consultancy Booking**: Interactive form for booking technology consultations
- **Service Showcase**: Beautiful presentation of software development services
- **Contact Integration**: Email notifications for new consultancy requests
- **Performance Optimized**: Fast loading times and SEO-friendly

## Services Offered

- **Web Development**: Modern, responsive web applications
- **Mobile Development**: Native and cross-platform mobile apps
- **Cloud Solutions**: Scalable cloud infrastructure and DevOps
- **Technology Consulting**: Strategic technology guidance

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd your-software-company
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your email configuration:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONSULTANCY_EMAIL=hello@yourcompany.com
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── api/               # API routes
│   ├── (components)/      # Page components
│   └── globals.css        # Global styles
├── components/            # Reusable components
├── shared/               # Shared utilities and components
├── styles/               # Additional styles
└── utils/                # Utility functions
```

## Customization

### Company Information
Update the following files with your company details:
- `src/components/Footer.tsx` - Contact information and social links
- `src/components/Navbar.tsx` - Navigation menu items
- `src/app/page.tsx` - Services and main content

### Styling
The website uses TailwindCSS for styling. Customize colors and branding in:
- `tailwind.config.js` - Theme configuration
- `src/app/globals.css` - Global styles

### Email Configuration
Configure email notifications in:
- `src/app/api/consultancy-request/route.ts` - Email templates and settings

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email hello@yourcompany.com or create an issue in the repository.

