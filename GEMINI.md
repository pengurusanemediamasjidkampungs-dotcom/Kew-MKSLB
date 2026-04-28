# MKSLB Finance Monitor - Custom Instructions

## Project Context
This application is a specialized financial monitoring portal for **Masjid Kampung Sungai Lang Baru (MKSLB)**. It is designed to provide transparency (Telus & Amanah) to the local community regarding mosque funds and special projects (Tabung Khusus).

## Core Identity & Tone
- **Language:** The User Interface (UI) and all communication with the user MUST be in **Bahasa Melayu**.
- **Tone:** Professional, religious (Islamic), respectful, and transparent.
- **Visual Style:** "Premium Emerald & Gold" aesthetic. Avoid generic designs. Use serif fonts for headings and monospace for financial data.

## Technical Rules
- **Authentication:** Users log in using `ID Ahli Kariah` (e.g., KSLB10001) and `No. Kad Pengenalan` (12 digits) as the password.
- **Data Persistence:** User data is managed via `/users.json`.
- **Backend:** Full-stack architecture (Express + Vite) is required to handle API routes for authentication and project management.
- **State Management:** Critical UI states (Theme, Auth Session) must be persisted in `localStorage`.

## Feature Specifics
- **Infaq 365:** A key feature focusing on consistent daily charity (RM1/day). UI must highlight this initiative prominently.
- **Project Status:** Projects in 'Pecahan Tabung Khusus' must have clear visual indicators:
  - `Urgent`: Red/Glowing
  - `Active`: Emerald
  - `Maintenance`: Amber
- **Theme Support:** Must support multiple predefined palettes (Green Dark, Beige Coffee, Light White, Premium Dark, Chocolate Brown, Yellow Bright).

## Admin Guidelines
- Administrative actions (like adding a project) should only be visible when `currentUser.role === 'admin'`.
- All financial entries must be recorded in the `Transaction History` with source tagging (e.g., TOYYIBPAY, BANK, KHAIRAT).
