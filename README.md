# HolysPredict Backend

This is the backend for the **HolysPredict** application, built using [NestJS](https://nestjs.com/). It provides RESTful APIs, handles business logic, and connects to a MongoDB database and Redis caching system.

The application is structured in a well-organized, modular fashion, making it highly maintainable and scalable.

---

## 🏗️ Project Structure

The codebase follows a Domain-Driven Design (DDD) inspired modular structure:

```
src/
├── app.module.ts            # Root application module
├── main.ts                  # Application entry point
├── core/                    # Core application utilities and shared logic
│   ├── constants/           # Global constants (e.g., error codes, status names)
│   ├── decorators/          # Custom decorators (e.g., @Public, @CurrentUser)
│   ├── errors/              # Custom domain-specific errors
│   ├── exceptions/          # Global exception filters (e.g., HTTP exception filter)
│   ├── guards/              # Authentication and authorization guards
│   ├── helpers/             # Utility functions
│   ├── infrastructure/      # Third-party integrations & system-level bindings
│   │   ├── database/        # Mongoose configuration
│   │   ├── email/           # Email service integrations (Nodemailer, etc.)
│   │   ├── file-upload/     # AWS S3 file upload configurations
│   │   ├── logger/          # Winston logging configurations
│   │   ├── payments/        # Payment gateway integrations (e.g., Paystack)
│   │   └── redis/           # Redis module configuration
│   ├── interceptors/        # Request/Response interceptors
│   └── templates/           # Reusable structures (e.g., email templates)
└── modules/                 # Feature domains/modules
    ├── auth/                # Authentication logic (login, registration, hashing)
    └── users/               # User management logic
```

### Key Highlights

- **`core/infrastructure`**: Wraps external services (DB, Redis, Payments, S3, Email) so that business logic remains clean.
- **`modules/`**: Each folder here represents an isolated feature domain containing its own Controllers, Services, and business rules.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:

- [Node.js](https://nodejs.org/en/) (v22+)
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)
- [npm](https://www.npmjs.com/)

### Environment Configuration

Create a `.env` file in the root directory. You can use this default configuration for local development via Docker:

```env
PORT=5000
MONGODB_URI=mongodb://mongodb:27017/holyspredict
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# SMTP / Email
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_SECURE=false
SMTP_USER=your_smtp_user
SMTP_PASSWORD=your_smtp_password
SMTP_FROM="HolysPredict" <noreply@holyspredict.com>
```

---

## 🐳 Running in Docker (Recommended)

The easiest way to run the application alongside its dependencies (MongoDB and Redis) is using Docker Compose.

1. **Build and start the containers:**

   ```bash
   docker compose up -d --build
   ```

2. **View the application logs:**

   ```bash
   docker compose logs -f app
   ```

3. **Stop the containers:**
   ```bash
   docker compose down
   ```

The application will be accessible at `http://localhost:5000`.

---

## 🛠️ Running Locally (Without Docker)

If you prefer to run the NestJS app directly on your host machine while relying on external MongoDB and Redis instances, follow these steps:

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Update your `.env`:**
   Change the connection strings to point to your `localhost` instances of MongoDB and Redis instead of the Docker service names.

   ```env
   MONGODB_URI=mongodb://localhost:27017/holyspredict
   REDIS_HOST=localhost
   ```

3. **Start the development server:**
   ```bash
   # watch mode
   npm run start:dev
   ```

The Node process should now be running and tracking your local changes.

---

## 🏗️ Production Build

To compile the application into standard JavaScript for a production deployment:

```bash
npm run build
```

Then, you can start the built code using:

```bash
npm run start:prod
```

## 📚 Scripts and Tools

- **`npm run format`**: Formats the codebase using Prettier.
- **`npm run lint`**: Lints the project files using ESLint.
- **`npm run test`**: Runs the Jest testing suite.
