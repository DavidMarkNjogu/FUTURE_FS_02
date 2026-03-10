# Leadflow CRM

A high-performance Client Lead Management System built with **Next.js 15 (App Router)** and **Tailwind CSS**, focusing on modern UI/UX patterns and strict data integrity.

## Tech Stack
- **Frontend Core**: Next.js 15, React 19, TypeScript
- **Styling ecosystem**: TailwindCSS v4, Custom Godly UI aesthetic (Dark backgrounds `#050505`, Emerald accents `#10b981`, sleek glassmorphism panels)
- **Database Architecture**: MySQL handling raw relational structure via the `mysql2/promise` adapter.

## Core Features
1. **Interactive Dashboard**: Dynamically surfaces leads automatically compiled from the backend database via optimized Server Components.
2. **Godly UI**: 1px lightweight borders, ambient shadow diffusion mappings, and pure backdrop-filter blurs.
3. **Optimized Server Actions**: Replaces outdated POST/GET REST paths with Type-Safe RPC-style Server Actions handling:
   - Data validation and Insertion.
   - Inline notes updating via `onBlur` listeners.
   - Status alterations instantaneously invoking `revalidatePath()`.

## Installation & Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Establish Database Variables:
   Duplicate `.env.example` to `.env` and assign your local MySQL configurations (Standard XAMPP credentials default to port `3306`, user `root`, empty password).

3. Boot Dev Server:
   ```bash
   pnpm run dev
   ```
   *Note: Upon initial connection, the internal Database engine will automatically synthesize `fs_crm` alongside the required strict-defined tables avoiding manual SQL migration steps.*
