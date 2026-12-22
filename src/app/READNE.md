# Jewellery Retail Management System

## Project Overview

A scalable Angular application designed to manage jewellery retailers, branches, products and business operations.

## Technology Stack

- Angular 21
- TypeScript
- SCSS
- Angular Signals
- Standalone Components
- Angular Router
- Lazy Loading
- Git and GitHub

## Day 1 Implementation

- Angular project initialization with strict mode
- Scalable folder architecture
- Reusable Retailer and Branch interfaces
- Header and Sidebar components
- Main layout with signal-based sidebar state
- Dashboard with business statistics
- Retailer listing with typed mock data
- Lazy-loaded feature routes
- Responsive dashboard grid
- Functional navigation

## Folder Structure

- `core/` — Application-level services, guards, interceptors and models
- `shared/` — Reusable components, directives and pipes
- `features/` — Business-specific modules and pages
- `layout/` — Application layout and navigation
- `app.routes.ts` — Central routing configuration

## Architecture Decisions

- Standalone components reduce module boilerplate.
- Lazy loading reduces initial bundle size.
- Signals manage local UI state.
- TypeScript interfaces ensure type safety.
- Feature-based architecture improves scalability.
- Separation of concerns improves maintainability.

## Run Locally

Install dependencies:

`npm install`

Start the development server:

`ng serve`

Open http://localhost:4200

## Future Enhancements

- Admin authentication
- Retailer CRUD operations
- Branch management
- Product catalogue
- Product assignment
- API integration
- Business reporting
- Automated testing

## Project Status

Day 1 — Application foundation implemented.