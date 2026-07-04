# Trippy Travel Website

A modern, responsive travel landing page built with React and Vite. Trippy is a polished front-end experience for a travel agency, featuring a multi-page layout with destination highlights, trip packages, services, an about section, and a contact form.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Application Flow](#application-flow)
- [Notes](#notes)
- [License](#license)

## Overview

Trippy is a travel-themed React application designed to showcase a tourism brand through an engaging user interface. The project is built as a single-page application using React Router for navigation between core pages such as Home, About, Services, and Contact.

The website emphasizes:

- A visually rich hero section
- Popular destination showcases
- Curated recent trip cards
- Information about the company and services
- A contact form with a simple submission experience

## Features

- Responsive navigation bar with a mobile-friendly menu toggle
- Hero banners for the homepage and section pages
- Featured destination cards with descriptive content and imagery
- Trip package cards for recent travel offerings
- About page with company history, mission, and vision
- Services page highlighting travel offerings
- Contact page with a styled form and submission feedback
- Footer with social and support links
- Smooth client-side routing with React Router

## Tech Stack

- React 19
- Vite 8
- React Router DOM 6
- CSS for component-level styling
- Font Awesome icons
- ESLint for code quality checks

## Project Structure

```text
src/
  App.jsx
  main.jsx
  index.css
  components/
    AboutUs.jsx
    ContactForm.jsx
    Destination.jsx
    DestinationData.jsx
    Footer.jsx
    Hero.jsx
    MenuItems.js
    Navbar.jsx
    ServiceDetails.jsx
    Trip.jsx
    TripData.jsx
  routes/
    About.jsx
    Contact.jsx
    Home.jsx
    Service.jsx
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

```bash
git clone <repository-url>
cd tour_and_travel
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` — starts the development server
- `npm run build` — creates a production build
- `npm run preview` — previews the production build locally
- `npm run lint` — runs ESLint for static checks

## Application Flow

### Routing

The app uses React Router and defines four main routes:

- `/` — Home page
- `/about` — About page
- `/service` — Services page
- `/contact` — Contact page

### Core Pages

- Home: Displays the hero section, destination highlights, recent trips, and footer
- About: Displays the hero banner, company profile, and footer
- Service: Displays the hero banner, trips, service highlights, and footer
- Contact: Displays the hero banner, contact form, and footer

### Reusable UI Components

- Navbar: Provides page navigation and a responsive hamburger menu
- Hero: Reusable banner component for page headers
- Destination: Showcases popular destinations using reusable destination cards
- Trip: Displays trip packages in card format
- Footer: Shared site footer for all pages
- ContactForm: Handles user-facing form submission behavior

## Notes

- This project is a front-end website and does not include a backend or database.
- The contact form currently uses a simple browser alert to confirm submission.
- The design uses custom CSS files for each component, making the structure easy to extend.
- The project was verified by running a production build successfully.

## License

This project does not currently include a dedicated license file. If you plan to distribute or reuse it, add an appropriate license before publishing.
