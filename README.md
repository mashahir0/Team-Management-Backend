# Team Management System - Backend

Robust Node.js & Express backend for a Team Management application featuring granular Role-Based Access Control (RBAC).

## Features

- **Authentication**: JWT-based secure authentication.
- **RBAC**: Flexible role and permission management.
- **Audit Logs**: Comprehensive tracking of all administrative actions.
- **Team Management**: Organize users into teams.
- **Secure API**: Global error handling and input validation.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Security**: Bcrypt for password hashing, JWT for sessions

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)

### Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root:
    ```env
    PORT=3006
    MONGO_URI=your_mongodb_uri
    JWT_SECRET=your_jwt_secret
    ```

3.  **Seed Permissions**:
    Run the seeding script to initialize default roles and permissions:
    ```bash
    node seed_permissions.js
    ```

4.  **Run the Server**:
    ```bash
    # Development mode
    npm run dev

    # Production mode
    npm start
    ```

## API Modules

- `auth`: Registration and Login.
- `users`: User profiles, role/team assignment.
- `roles`: Custom role creation and permission mapping.
- `teams`: Team creation and member listing.
- `audit-logs`: System activity monitoring.
