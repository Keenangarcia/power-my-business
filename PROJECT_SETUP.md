# Power My Business - Project Setup Summary

## Project Overview

**Power My Business** is a B2B marketing and growth strategy website built with modern web technologies. The project has been successfully transferred, extracted, and is now running on a development server.

## Technology Stack

The project uses the following technologies:

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with custom configuration
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **Form Management**: React Hook Form with Zod validation
- **Routing**: Wouter (lightweight React router)
- **Animation**: Framer Motion
- **Backend**: Express.js server
- **Package Manager**: pnpm

## Project Structure

```
power-my-business/
├── client/                 # Frontend application
│   ├── public/            # Static assets
│   │   └── images/        # Image assets
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility libraries
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main app component
│   │   ├── const.ts       # Constants
│   │   ├── index.css      # Global styles
│   │   └── main.tsx       # Entry point
│   └── index.html         # HTML template
├── server/                # Backend server
│   └── index.ts           # Express server entry
├── shared/                # Shared code between client and server
│   └── const.ts           # Shared constants
├── drizzle/               # Database migrations (if applicable)
├── patches/               # Package patches
│   └── wouter@3.7.1.patch
├── package.json           # Project dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── components.json        # shadcn/ui components config
└── ideas.md               # Design brainstorming document
```

## Jotform Integration

The project includes a custom Jotform integration for lead capture. The integration is implemented in:

**File**: `client/src/components/LeadForm.tsx`

**Form ID**: `260086230443045`

**Submission Endpoint**: `https://submit.jotform.com/submit/260086230443045`

The form collects the following information:
- Full Name (split into first and last name)
- Email Address
- Phone Number
- Company Name
- Website URL (optional)
- Message (optional)

The form uses `no-cors` mode for client-side submission and provides optimistic UI feedback to users.

## Design Philosophy

The website follows a **Corporate Modernism / Trust-Based Professionalism** design movement with:

- **Color Scheme**:
  - Deep Navy Blue (#0F172A) - Trust and authority
  - Electric Cyan (#06B6D4) - Energy and innovation
  - Gold/Amber (#F59E0B) - Value and success
  - Clean White (#FFFFFF) and Light Gray (#F8FAFC) - Modern readability

- **Key Features**:
  - Asymmetric split screens
  - Card-based grid layouts
  - Sticky navigation
  - Geometric overlays
  - Data visualization elements
  - Texas iconography
  - Smooth animations and micro-interactions

## Development Commands

The following npm scripts are available:

```bash
# Start development server (currently running)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Preview production build
pnpm preview

# Type checking
pnpm check

# Format code
pnpm format
```

## Current Status

✅ **Project extracted** from `power-my-business-transfer.zip`  
✅ **Dependencies installed** using pnpm  
✅ **Development server running** on port 3000  
✅ **Public URL available** for testing and development  

## Development Server Access

- **Local URL**: http://localhost:3000
- **Public URL**: https://3000-il2r5mk1wrv4ufmeeykv5-31c81d14.us2.manus.computer

The development server is currently running and ready for continued development. All changes to the source code will be hot-reloaded automatically.

## Next Steps

You can now continue developing the project exactly as it was. The project structure, dependencies, and Jotform integration are all preserved and functional.

To make changes:
1. Edit files in the `client/src/` directory for frontend changes
2. Edit files in the `server/` directory for backend changes
3. The development server will automatically reload with your changes
4. Use the public URL to test the website from any device

---

**Project Setup Date**: January 9, 2026  
**Setup Status**: ✅ Complete and Ready for Development
