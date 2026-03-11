# LensCraft Studio

LensCraft Studio is a React single-page photography portfolio site built with Vite, React Router, and Tailwind CSS. The project includes a landing page, portfolio showcase, services page, about page, booking flow, contact flow, shared layout components, and a small automated QA test suite for the main form interactions.

## Stack

- React 19
- Vite 7
- React Router 7
- Tailwind CSS 4
- ESLint 9
- Vitest + Testing Library

## Available Scripts

Install dependencies first:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

Run automated tests:

```bash
npm test
```

## App Routes

- `/` Home page
- `/portfolio` Portfolio gallery and lightbox experience
- `/services` Photography service offerings
- `/booking` Booking request form
- `/about` Studio story, team, and animated stats
- `/contact` Contact form, studio details, and map

## Project Structure

```text
src/
	components/   Shared UI building blocks and layout
	hooks/        Reusable React hooks
	pages/        Route-level pages
	test/         Vitest and Testing Library QA coverage
	assets/       Images used across the site
```

## QA And Testing

The project has baseline automated QA coverage for the highest-risk user-facing flows:

- Booking form validation
- Booking success flow and form reset
- Contact form validation
- Contact success flow and form reset

Test files:

- `src/test/forms.test.jsx`
- `src/test/setup.js`

Current quality gates verified in the project:

- `npm run lint`
- `npm test`
- `npm run build`

## Current Functional Notes

- The booking and contact forms currently simulate successful submission on the client side. They do not yet post to a backend API or email service.
- Social media icons in the UI are presentational right now and should be wired to real external URLs before production launch.

## Suggested Next Steps

- Connect booking and contact submissions to a real backend or email workflow
- Add route-level and accessibility-focused tests
- Replace placeholder social links with real destinations
