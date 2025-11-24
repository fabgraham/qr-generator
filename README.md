# QR Code Generator

A React application that generates QR codes for three input types: `URL`, `Text`, and `Contact` (vCard). It provides real-time QR generation, PNG download, copy-to-clipboard, and a clean, responsive UI.

## Features
- Three input tabs: `URL`, `Text`, `Contact (vCard)`
- Real-time generation using the `QR Server API`
- Contact vCard 3.0 format (name, phone, email, organization, website)
- Download QR as PNG and copy encoded data
- Responsive layout with modern styling
- Ensures URL QR codes open the website directly when scanned

## Tech Stack
- `React 18`, `TypeScript`, `Vite`
- `Tailwind CSS` for styling
- External API: `https://api.qrserver.com/v1/create-qr-code/`

## Quick Start
- Install: `npm install`
- Run dev server: `npm run dev` (opens at `http://localhost:5173/`)
- Build: `npm run build`
- Preview build: `npm run preview`

## Usage
- URL tab: enter a full URL (e.g., `https://example.com`) to generate a scannable code that opens the site.
- Text tab: enter any text to encode.
- Contact tab: fill out the form to generate a vCard QR.
- Use the `Download` button to save a PNG and `Copy Data` to copy the underlying payload.

## Logo
- Default logo path: `/assets/logo.png` served from the `public` folder.
- File location: place your image at `public/assets/logo.png`.
- Component: `src/components/Logo.tsx` (use `<Logo size={64} src="/assets/logo.png" />` or swap the default path in the component).

## Key Files
- Entry: `src/main.tsx`, `src/App.tsx`
- Page: `src/pages/Home.tsx`
- Components: `Header`, `TabNavigation`, `URLInput`, `TextInput`, `ContactInput`, `QRDisplay`, `ActionButtons`, `Logo`
- Hook: `src/hooks/useQRGenerator.ts`
- Types: `src/types/qr.ts`

## QR Server API Example
`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com`

## Notes
- URL validation happens client-side to encourage direct website opening on scan.
- Empty-state messages guide users to fill inputs; buttons disable until data exists.
