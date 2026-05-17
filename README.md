# Login Flow — Frontend Assignment (https://login-flow-pi.vercel.app/)

A React + TypeScript implementation of the provided Figma account-creation flow. The UI uses the exported Figma illustration, scoped CSS Modules, controlled form inputs, and step-by-step validation.

## Screens

| Step | Screen | Functionality |
|------|--------|---------------|
| 1 | Account Type | Personal / Business selection |
| 2 | Mobile Number | Country code selector and 10-digit mobile number entry |
| 3 | OTP Verification | 4-digit OTP with auto-advance, paste support, keyboard navigation, and resend reset |
| 4 | Name Entry | First name and last name with character-only input |
| 5 | Create Password | Password and confirm password with show / hide toggles |
| — | Success Modal | Gray details summary box and dashboard action |

## Tech Stack

| Tool | Why |
|------|-----|
| React 18 | Component model and hooks |
| TypeScript | Typed form state and step contracts |
| Vite | Fast local development and production builds |
| CSS Modules | Scoped component styling without runtime dependencies |

No external UI library is used.

## Project Structure

```text
src/
├── components/
│   ├── Illustration/      # Loads the exported Figma SVG asset
│   ├── ProgressBar/       # Continuous top progress indicator
│   ├── SuccessModal/      # Completion overlay
│   └── steps/
│       ├── AccountTypeStep.tsx
│       ├── MobileNumberStep.tsx
│       ├── OTPStep.tsx
│       ├── NameStep.tsx
│       └── PasswordStep.tsx
├── hooks/
│   └── useMultiStep.ts    # Form state, validation, navigation, submit state
├── types/
│   └── index.ts           # Shared TypeScript types
├── App.tsx                # Layout shell and step routing
├── App.module.css         # Page-level layout and navigation styles
└── index.css              # Global reset and CSS variables

public/
└── figma-illustration.svg # Exact exported illustration asset
```

## Behavior

- Validation runs when the user clicks `Continue`.
- Errors clear per field as the user edits that field.
- Mobile number input accepts digits only and is capped at 10 digits.
- Name fields accept letters plus normal name separators: spaces, hyphens, and apostrophes.
- OTP fields accept one digit per box, auto-advance, support backspace retreat, arrow navigation, and paste-to-fill.
- `Resend OTP` clears the OTP boxes, clears OTP errors, and focuses the first OTP box.
- Password fields support visibility toggles and require matching values.
- The final submit shows a compact success modal with the selected account type, name, and mobile number.

## Code Comments

Comments are intentionally focused on non-obvious behavior:

- `useMultiStep.ts` explains shared form state, step-scoped validation, and simulated submit state.
- `MobileNumberStep.tsx` documents numeric input limiting.
- `NameStep.tsx` documents character-only name sanitization.
- `OTPStep.tsx` documents focus management, paste handling, backspace behavior, and resend reset.
- `App.tsx` documents the shared step prop contract and step remounting.

## Running Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

The production output is generated in `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Submission Checklist

- Figma illustration asset is included in `public/figma-illustration.svg`.
- All five flow screens are implemented.
- Input validation covers account type, mobile number, OTP, name, and password confirmation.
- Success modal matches the final design structure, including the gray details box.
- Production build passes with `npm run build`.
