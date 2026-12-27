# 🚗 Car Management System

A full-stack web application for managing vehicle information, built with **Angular 18, Node.js, Express.js and MySQL**.

The application provides a simple interface to register vehicles, view the vehicle list, display detailed information, update existing records and delete vehicles.

The frontend communicates with a RESTful backend API, while MySQL handles persistent data storage.

> **Project Status:** Academic Project – Under Development.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation-and-configuration)
- [Database Configuration](#-database-configuration)
- [Running the Application](#-running-the-application)
- [REST API Documentation](#-rest-api-documentation)
- [Testing](#-testing)
- [Future Improvements](#-future-improvements)

---

## 🚀 Overview

The Car Management System is a web application designed to simplify vehicle information management.

It allows users to manage vehicle records through an intuitive Angular interface and a REST API powered by Express.js.

Each vehicle record contains:

- Vehicle brand.
- Vehicle model.
- Manufacturing date.
- Year.
- Color.
- Contact email.
- Contact phone number.

The application uses MySQL to store vehicle information and provides CRUD operations through its backend API.

---

## ✨ Features

### 🚘 Vehicle Management

- Add new vehicles.
- Display all registered vehicles.
- View detailed vehicle information.
- Update existing vehicle records.
- Delete vehicles.
- Retrieve individual vehicle details by ID.

### 📝 Form Validation

The application uses Angular Reactive Forms to validate user input.

Validation includes:

- Required fields.
- Minimum character length.
- Brand and model format validation.
- Email format validation.
- Telephone number validation.
- Manufacturing date validation.

### 🔄 REST API Integration

The Angular frontend communicates with the backend through HTTP requests.

Supported operations:

- GET – Retrieve vehicle information.
- POST – Add a new vehicle.
- PUT – Update an existing vehicle.
- DELETE – Remove a vehicle.

### 🗄️ Database Management

- MySQL relational database.
- Automatic creation of the `voitures` table if it does not exist.
- Persistent vehicle records.
- SQL queries using parameterized inputs for ID-based operations.

---

## 🏗️ System Architecture

The project follows a client-server architecture with three main layers.

```mermaid
flowchart TB
    USER["👤 User"]

    subgraph FRONTEND["Frontend Layer"]
        ANGULAR["Angular 18 Application"]
        FORM["Reactive Forms"]
        SERVICE["VoitureService"]
    end

    subgraph BACKEND["Backend Layer"]
        API["Express.js REST API<br/>Port 3001"]
        CRUD["CRUD Operations"]
        CORS["CORS & JSON Middleware"]
    end

    subgraph DATABASE["Database Layer"]
        MYSQL[("MySQL Database<br/>voitures_db")]
        TABLE["voitures Table"]
    end

    USER --> ANGULAR
    ANGULAR --> FORM
    FORM --> SERVICE
    SERVICE -->|"HTTP / JSON"| API
    API --> CORS
    CORS --> CRUD
    CRUD --> MYSQL
    MYSQL --> TABLE

    style ANGULAR fill:#dd0031,color:#fff
    style API fill:#15803d,color:#fff
    style MYSQL fill:#2563eb,color:#fff
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Angular Frontend | User interface and navigation |
| Reactive Forms | Input management and validation |
| VoitureService | HTTP communication with the backend |
| Express.js | REST API and business operations |
| MySQL | Persistent vehicle data storage |

### Application Communication

```text
User
  |
  v
Angular Frontend
  |
  v
VoitureService
  |
  | HTTP Requests / JSON
  v
Express.js API (Port 3001)
  |
  v
MySQL Database
```

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Angular 18 |
| Programming Language | TypeScript |
| Styling | SCSS |
| Forms | Angular Reactive Forms |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MySQL |
| Database Driver | mysql2 |
| HTTP Communication | Angular HttpClient |
| Reactive Programming | RxJS |
| Server-Side Rendering | Angular SSR |
| Testing | Jasmine, Karma |
| Package Management | npm |
| Version Control | Git |

---

## 📁 Project Structure

```text
test-main/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   │
│   │   │   ├── ajouter-voiture/
│   │   │   │   ├── ajouter-voiture.component.ts
│   │   │   │   ├── ajouter-voiture.component.html
│   │   │   │   ├── ajouter-voiture.component.scss
│   │   │   │   └── ajouter-voiture.component.spec.ts
│   │   │   │
│   │   │   └── liste-voitures/
│   │   │       ├── liste-voitures.component.ts
│   │   │       ├── liste-voitures.component.html
│   │   │       ├── liste-voitures.component.scss
│   │   │       └── liste-voitures.component.spec.ts
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.routes.ts
│   │   ├── app.config.ts
│   │   ├── voiture.service.ts
│   │   └── log.service.ts
│   │
│   ├── main.ts
│   ├── main.server.ts
│   ├── index.html
│   └── styles.scss
│
├── server.js
├── server.ts
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## 💻 Prerequisites

Make sure the following tools are installed:

| Software | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Angular CLI 18 | Angular development tools |
| MySQL Server | Database management |
| Git | Version control |
| VS Code | Recommended development environment |

Verify the installations:

```bash
node --version
npm --version
git --version
mysql --version
```

Install Angular CLI:

```bash
npm install -g @angular/cli@18
```

---

## 📥 Installation and Configuration

### 1. Clone the Repository

```bash
git clone <REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd test-main
```

### 3. Install Dependencies

```bash
npm install
```

This command installs the Angular, Express, MySQL and other required dependencies defined in `package.json`.

---

## 🗄️ Database Configuration

### 1. Start MySQL

Start your MySQL server using MySQL Workbench, XAMPP, WAMP or another MySQL environment.

### 2. Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE voitures_db;

USE voitures_db;
```

### 3. Database Table

The backend automatically creates the `voitures` table when it successfully connects to MySQL.

The table structure is:

```sql
CREATE TABLE IF NOT EXISTS voitures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marque VARCHAR(255) NOT NULL,
    modele VARCHAR(255) NOT NULL,
    annee INT NOT NULL,
    couleur VARCHAR(255) NOT NULL,
    dateFabrication DATE NOT NULL,
    email VARCHAR(255) NOT NULL,
    telephone VARCHAR(20) NOT NULL
);
```

### 4. Configure MySQL Credentials

Open `server.js` and configure your database connection:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'voitures_db'
});
```

Replace the username and password with your local MySQL credentials.

---

## ▶️ Running the Application

The application requires two servers:

- Angular frontend: Port `4200`.
- Express.js backend: Port `3001`.

### Step 1 – Start the Backend

Open the first terminal:

```bash
npm run server
```

The backend API will be available at:

```text
http://localhost:3001
```

Expected console output:

```text
✓ Serveur API démarré sur http://localhost:3001
✓ Connecté à MySQL
✓ Table voitures créée ou déjà existante
```

The database messages appear only if MySQL connects successfully.

### Step 2 – Start the Angular Frontend

Open a second terminal in the project directory:

```bash
npm start
```

The Angular development server will be available at:

```text
http://localhost:4200
```

### Step 3 – Access the Application

Open your browser:

```text
http://localhost:4200
```

The default route redirects to the vehicle registration page.

### Quick Start

```bash
# Install dependencies
npm install

# Terminal 1: Start backend
npm run server

# Terminal 2: Start frontend
npm start
```

---

## 🌐 REST API Documentation

**Base URL:**

```text
http://localhost:3001
```

The backend exposes the following REST endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/voitures` | Retrieve all vehicles |
| GET | `/voitures/:id` | Retrieve a vehicle by ID |
| POST | `/voitures` | Add a new vehicle |
| PUT | `/voitures/:id` | Update a vehicle |
| DELETE | `/voitures/:id` | Delete a vehicle |

### 1. Retrieve All Vehicles

```http
GET /voitures
```

### 2. Retrieve a Vehicle by ID

```http
GET /voitures/1
```

### 3. Add a Vehicle

```http
POST /voitures
Content-Type: application/json
```

Example request body:

```json
{
    "marque": "Toyota",
    "modele": "Corolla",
    "annee": 2025,
    "couleur": "White",
    "dateFabrication": "2025-01-15",
    "contact": {
        "email": "contact@example.com",
        "telephone": "12345678"
    }
}
```

### 4. Update a Vehicle

```http
PUT /voitures/1
Content-Type: application/json
```

Use the same JSON structure as the creation endpoint.

### 5. Delete a Vehicle

```http
DELETE /voitures/1
```

---

## 🧪 Testing the API

You can test the backend using:

- Postman
- Insomnia
- cURL

Example commands:

```bash
# Get all vehicles
curl http://localhost:3001/voitures

# Get vehicle with ID 1
curl http://localhost:3001/voitures/1

# Delete vehicle with ID 1
curl -X DELETE http://localhost:3001/voitures/1
```

### Angular Unit Tests

Run the test suite:

```bash
npm test
```

The project uses Jasmine and Karma for Angular component testing.

### Production Build

Build the Angular application:

```bash
npm run build
```

The generated production files are available in:

```text
dist/ajouter-voiture/
```

---

## 🔧 Useful Commands

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm start` | Start Angular frontend |
| `npm run server` | Start Express backend |
| `npm run build` | Build Angular application |
| `npm run watch` | Development build with watch |
| `npm test` | Run Angular tests |
| `ng serve --open` | Start frontend and open browser |

---

## 🔮 Future Improvements

Potential enhancements for the project:

- [ ] Add vehicle search and filtering.
- [ ] Implement pagination.
- [ ] Add vehicle image uploads.
- [ ] Improve user authentication and authorization.
- [ ] Add administrator and standard user roles.
- [ ] Implement more advanced vehicle validation.
- [ ] Improve API error handling.
- [ ] Add backend automated tests.
- [ ] Introduce environment-based configuration.
- [ ] Add Docker support for frontend, backend and MySQL.
- [ ] Improve application security.

---

## 🔐 Security Considerations

The current project is intended for academic and development purposes.

Recommended improvements before production deployment:

- Move database credentials into environment variables.
- Implement secure password hashing if authentication is introduced.
- Validate incoming API data on the backend.
- Configure CORS for trusted origins.
- Use HTTPS in production.
- Avoid exposing internal database errors to clients.
- Implement proper database connection management.

---

## 🎓 Project Information

| Attribute | Details |
|---|---|
| Project | Car Management System |
| Application Type | Full-Stack Web Application |
| Frontend | Angular 18 |
| Backend | Node.js & Express.js |
| Database | MySQL |
| Architecture | Client–Server |
| API | REST |
| Status | Under Development |

---

## 👨‍💻 Contributors

Developed as part of an academic software engineering project.

Contributions, suggestions and feedback are welcome.

---

## 📄 License

No license has currently been specified for this project. All rights remain subject to the project's ownership and academic requirements.
