♻️ E-Waste Collection Platform
================================

A production-ready, full-stack E-Waste Collection Platform built with React + Node.js + MongoDB, featuring strict lifecycle enforcement, JWT authentication, role-based authorization, and audit-ready workflows.

-> Designed to mirror real-world logistics systems, not demo apps.

🚀 Project Overview
=====================

This platform enables users to request e-waste collection, technicians to perform pickups, and admins to oversee operations — all through secure, backend-driven workflows.

Core Principles
================

-> Backend as the single source of truth

-> No client-side role or state manipulation

-> Strict lifecycle enforcement

-> Scalable, production-grade architecture

-> Realistic dashboards & audit logs

🔄 Collection Lifecycle (Strict & Enforced)
=============================================

requested → assigned → picked → completed


-> Each transition is role-restricted

-> Transitions are validated at runtime

-> Invalid or out-of-order actions are blocked

-> I actions are enabled/disabled only based on backend state

👥 User Roles & Capabilities
==============================
👤 User
=========

-> Register & login

-> Create e-waste collection requests

-> Select e-waste items (admin-managed catalog)

-> View only personal collection history

-> Track real-time request status

🛠 Technician
==============

-> Secure login

-> View only assigned collections

-> Mark collections as Picked and Completed

-> View activity logs for assigned tasks

👑 Admin
==========

-> View all collections

-> Assign technicians

-> Manage e-waste item master data

-> View audit logs (activity trail)

-> Access dashboard analytics & workload insights

🔐 Authentication & Authorization
===================================

-> JWT-based authentication

-> Identity & role derived only from token

-> Role-based authorization middleware

-> Protected routes for Admin & Technician

-> Zero trust in client-side role manipulation

🧾 E-Waste Item Management (Master Data)
==========================================

-> E-waste items are admin-managed

-> Users cannot create or modify items

-> Frontend uses ObjectIds transparently

-> Backend validates all item references before persistence

🧾 Activity Logs (Audit Trail)
================================

Automatically records critical actions:

-> Technician assignment

-> Pickup confirmation

-> Completion confirmation

-> Each log stores:

-> Action performed

-> Actor (Admin / Technician)

-> Timestamp

-> Access rules

-> Admin: full visibility

-> Technician: assigned collections only

-> Logs are read-only

📊 Dashboard & Analytics
==========================

-> Status-wise collection counts

-> Technician workload overview

-> Aggregated data for admin dashboards

-> Analytics-ready APIs

🧱 System Architecture
==========================

Backend Architecture (MVC + Layered)
=====================================

Request
  ↓
Auth Middleware
  ↓
Role Middleware
  ↓
DTO Validation
  ↓
Controller (Business Logic)
  ↓
Model (MongoDB)


-> DTO-driven input handling

-> Mass-assignment protection

-> Controllers never trust raw request bodies

🎨 Frontend Architecture
===========================

Design Philosophy
==================

-> Modern, minimal SaaS-grade UI

-> Mobile-first & fully responsive

-> Role-aware navigation

-> Clean transitions & feedback

-> Built for real users, not demos

-> Frontend Strategy

-> Component-driven design

-> Role-aware layouts

-> Centralized auth & data state

-> Backend-controlled UI behavior

-> Dedicated API service layer

🛠 Tech Stack
==============

Frontend
==========

-> React (Vite)

-> JavaScript (ES6+)

-> Tailwind CSS

-> REST API integration

-> JWT handling

Backend
========

-> Node.js

-> Express.js

-> MongoDB

-> Mongoose

-> JWT Authentication

-> Role-based middleware

-> DTO-based validation

🗂 Project Structure
====================

Frontend
==========

src/
├── assets
├── components
├── pages
│   ├── admin
│   ├── user
│   └── technician
├── routes
├── services
├── utils
├── App.jsx
├── main.jsx
└── index.css

Backend
=========

src/
├── config
├── controllers
├── dto
├── middleware
│   └── validations
├── models
├── routes
├── utils
├── index.js
└── .env

⚡ Performance & Scalability
===============================

-> Vite-powered frontend builds

-> Tailwind CSS tree-shaking

-> Optimized API calls

-> Predictable UI rendering

-> Scalable backend layering

🏁 Project Status
=====================

✅ Frontend complete
✅ Backend complete
✅ Fully integrated
✅ Secure & production-ready
🚀 Deployment done successfully

🏆 Final Note
================

This project demonstrates:

Real-world full-stack engineering
          ↓
Strict backend-controlled workflows
          ↓
Secure role-based access control
          ↓
Audit-ready activity tracking
          ↓
Production-grade scalability
