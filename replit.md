# Harry's Portfolio

A minimal yet professional dark-themed portfolio website for Harry, a Full Stack Developer.

## Overview

This is a single-page portfolio website featuring:
- Dark mode design with neon blue (#00d4ff) accent colors
- Smooth scroll navigation and elegant animations
- Responsive layout for all device sizes
- Functional contact form
- PDF portfolio download feature

## Project Structure

### Frontend (`client/`)
- **Pages**: 
  - `Home.tsx` - Main portfolio page with all sections
  - `not-found.tsx` - 404 page
  
- **Components**:
  - `Navbar.tsx` - Fixed navigation with smooth scroll
  - `Hero.tsx` - About section with portrait and introduction
  - `Work.tsx` - Project showcase grid
  - `ProjectCard.tsx` - Individual project card component
  - `Contact.tsx` - Contact form with validation
  - `Footer.tsx` - Copyright footer
  - `PDFDownload.tsx` - Fixed PDF download button

- **Libraries**:
  - `pdf-generator.ts` - jsPDF implementation for portfolio PDF

### Backend (`server/`)
- **Routes**: `/api/contact` - Contact form submission endpoint
- **Storage**: In-memory storage (not currently used for portfolio)

### Shared (`shared/`)
- `schema.ts` - Zod validation schemas for contact form

## Features

### 1. Hero Section
- Professional portrait with neon blue ring effect
- Name with glowing text shadow
- Title, tagline, and bio
- Smooth scroll indicator

### 2. Project Showcase
Three featured projects with gradient hero images:
- **DevTrack** - Project management app (React, Node.js, MongoDB)
- **Shoply** - E-commerce platform (Next.js, Stripe, Tailwind)
- **AI Resume Builder** - AI-powered resume tool (OpenAI API, Flask, TypeScript)

### 3. Contact Form
- Validated inputs (name, email, message)
- Real-time form submission with loading states
- Success/error toast notifications
- Social links (GitHub, LinkedIn, Email)

### 4. PDF Download
- Generates professional one-page portfolio PDF
- Includes about section, all projects, and contact info
- Dark theme with neon blue accents
- Downloads as "Harry-Portfolio.pdf"

## Technology Stack

**Frontend:**
- React with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- React Query for data fetching
- shadcn/ui components
- jsPDF for PDF generation

**Backend:**
- Express.js
- Node.js
- Zod for validation

## Design System

**Colors:**
- Background: Dark charcoal (#0a0a0a)
- Primary (Neon Blue): #00d4ff / hsl(195 100% 50%)
- Text: White/off-white with various opacity levels
- Cards: Slightly lighter dark (#1a1a1a)

**Typography:**
- Sans: Inter (body text)
- Display: DM Sans (headings)
- Generous whitespace and clean hierarchy

**Interactions:**
- Smooth scroll behavior
- Fade-in animations on scroll
- Neon glow effects on hover
- Interactive buttons with elevation system

## API Endpoints

### POST /api/contact
Submit contact form message

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here (min 10 chars)"
}
```

**Response (200):**
```json
{
  "message": "Message received! I'll get back to you soon."
}
```

**Response (400):**
```json
{
  "message": "Invalid form data",
  "errors": { "field": ["error messages"] }
}
```

## Development

The project uses a full-stack JavaScript setup:
- Frontend runs on Vite dev server
- Backend runs on Express
- Both served on port 5000
- Hot module replacement enabled

## Deployment Notes

To enable email functionality in production:
1. Add email service credentials (SMTP or service like SendGrid)
2. Update the contact route in `server/routes.ts` to send actual emails
3. Remove the TODO comment and implement nodemailer

The portfolio currently logs contact form submissions to console. In production, integrate a proper email service with environment variables for credentials.

## Assets

- Portrait image: `attached_assets/ayomide_1762534036968.jpeg`
- Project hero images: Generated via CSS gradients

## Future Enhancements

Potential additions mentioned in requirements but not yet implemented:
- Blog section for technical articles
- Individual project detail pages
- Dark/light mode toggle (currently dark mode only)
- CMS integration for easy content updates
- Analytics integration
