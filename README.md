This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# 🎓 CampusNest - Student Portal Management System

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</p>

A robust, enterprise-grade full-stack Student Portal application built with **Next.js (App Router)**, **NestJS**, and **PostgreSQL**. This platform empowers students to register, securely log in, customize profiles, and manage academic courses through a dynamic, responsive dashboard.

---

## 🚀 Key Features

### 🔐 Advanced Authentication & Security
* **Secure Auth:** Student Registration and Login featuring password hashing via `bcrypt`.
* **Session Guarding:** Robust Route Protection implemented using JWT (JSON Web Tokens) and NestJS Guards.
* **Data Validation:** Strict payload validation using `zod` on the frontend and `class-validator` (DTOs) on the backend.

### 👤 Profile Workspace
* Dynamic profile management allowing students to view, update, or gracefully delete their accounts.
* Client-side responsive forms backed by automated state management.

### 📚 Course Management (CRUD)
* **Full CRUD Operations:** Seamlessly add, update, read, and delete academic courses.
* **Relational Integrity:** One-to-Many entity mapping between Students and Courses with automated `CASCADE` deletion.

---

## 🛠 Tech Stack Core

| Frontend | Backend | Database & DevOps |
| :--- | :--- | :--- |
| **Framework:** Next.js 15+ (React) | **Framework:** NestJS | **Engine:** PostgreSQL |
| **Styling:** Tailwind CSS | **ORM:** TypeORM | **Auth:** JWT / Passport |
| **HTTP Client:** Axios | **Security:** Bcrypt | **Version Control:** Git / GitHub |
| **Validation:** Zod | **Validation:** Class-Validator | **Env Management:** Dotenv |

---

## 📂 Architecture & Project Structure

```bash
CampusNest/
├── Frontend/
│   ├── app/                      # Next.js App Router (Pages, Layouts)
│   │   ├── course/               # Course List View
│   │   │   └── [id]/             # Dynamic Single Course Workspace
│   │   ├── dashboard/            # Core Protected Student Dashboard
│   │   └── (auth)/               # Login & Registration route groups
│   ├── components/               # Reusable UI Elements (Navbar, Sidebar, Buttons)
│   └── lib/                      # Axios Instance & Global Utilities
│
└── Backend/
    ├── src/
    │   ├── student/              # Student Module, Controller, and Service
    │   ├── course/               # Course Module, Controller, and Service
    │   ├── dto/                  # Data Transfer Objects for Strict Validation
    │   ├── entities/             # TypeORM Database Schema Definitions
    │   ├── app.module.ts         # Central Application Module Configuration
    │   └── main.ts               # Application Bootstrapper (CORS, ValidationPipes)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
