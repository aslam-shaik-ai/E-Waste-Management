♻️ E-Waste Collection Backend
===============================

A production-ready backend system built with Node.js, Express, and MongoDB to manage e-waste collection workflows using JWT authentication, role-based authorization, DTO-driven input

handling, and strict lifecycle enforcement.

🚀 Project Overview
====================

This backend powers a complete e-waste collection platform, covering everything from user requests to technician pickups and admin oversight.

🔄 Collection Lifecycle (Strict & Enforced)
==============================================

                requested → assigned → picked → completed

Each transition is:

→ Role-restricted

→ Validated at runtime

→ Blocked if attempted out of order

👥 User Roles & Capabilities
==============================

👤 User
========

Register & login → Create e-waste collection requests → View only their own collections → Track real-time status updates

👑 Admin
===========

View all collections → Assign technicians to collections → Perform all CRUD e-waste item master data → View activity logs (audit trail) → Access dashboard statistics

🛠 Technician
==============

View only assigned collections → Mark collection as picked → Mark collection as completed → View logs for assigned collections only

🔐 Authentication & Authorization
===================================

→ JWT-based authentication

→ Role-based authorization via middleware

→ User identity derived from token only

→ No client-side spoofing of user or role

→ Admin-only and Technician-only guarded routes

🧾 E-Waste Items (Master Data)
================================

→ E-waste items are admin-managed

→ Users cannot create or modify items

→ Users select items via frontend UI (ObjectIds handled internally)

→ Backend validates all item references before saving collections

🧾 Activity Logs (Audit Trail)
================================

Automatically logs key actions:

        → Assignment

        → Pickup

        → Completion

Stores:

        → Action performed

        → Actor (admin / technician)

        → Timestamp

→ Logs are read-only

→ Admin has full visibility

→ Technicians see logs for assigned collections only


📊 Dashboard APIs
======================

→ Status-wise collection counts

→ Technician workload overview

→ Aggregated data for admin dashboards and analytics

🧱 Architecture & Design
===========================

✔️ MVC + Layered Architecture
==============================

Request
  ↓
Auth Middleware
  ↓
Role Middleware
  ↓
Validation (DTO / Validation Middleware)
  ↓
Controller (Business Logic)
  ↓
Model (Database)

✔️ DTO-Driven Input Handling
==============================

→ DTOs used to shape and whitelist request data

→ Prevents mass-assignment vulnerabilities

→ Controllers never trust raw req.body

🗂 Project Structure
=====================

src/
├── config
├── controllers
├── dto
│   ├── admin
│   ├── collection
│   ├── item
│   ├── technician
│   └── user
├── middleware
│   └── validations
├── models
├── routes
├── utils
├── index.js
└── .env

🛠 Tech Stack
===============

Node.js → Express.js → MongoDB → Mongoose → JWT Authentication → Role-based Middleware

🏁 Project Status
===================

✅ Backend fully complete

✅ Secure and production-ready

🚀 Ready for frontend integration or deployment

🏆 Final Note
================

This project demonstrates:

                          Real-world backend engineering
                                        ↓
                          Secure role-based architecture
                                        ↓
                          Strict State-controlled workflows
                                        ↓
                          Audit-ready activity logging
                                        ↓
                          Scalable MVC + layered design