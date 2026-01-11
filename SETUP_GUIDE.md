# Hospital Resource Management System (HRMS) - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v20.12 or higher)
- npm (v10 or higher)

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - The `.env` file should already be created
   - Default configuration uses SQLite database

4. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

5. **Push database schema**
   ```bash
   npx prisma db push
   ```

6. **Seed the database with sample data**
   ```bash
   npm run seed
   ```

7. **Start the backend server**
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory** (in a new terminal)
   ```bash
   cd client
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - The `.env.local` file should already be created
   - It points to `http://localhost:5000/api`

4. **Start the frontend development server**
   ```bash
   npm run dev
   ```

   The app will run on `http://localhost:5173`

## 🔐 Default Login Credentials

After seeding the database, you can login with:

| Role   | Email                    | Password    |
|--------|--------------------------|-------------|
| Admin  | admin@hospital.com       | password123 |
| Doctor | dr.smith@hospital.com    | password123 |
| Nurse  | nurse@hospital.com       | password123 |
| Staff  | staff@hospital.com       | password123 |

## 📋 Features

### ✅ Implemented Features

1. **Authentication & Authorization**
   - JWT-based authentication
   - Role-based access control (RBAC)
   - Secure password hashing

2. **Dashboard**
   - Real-time statistics
   - Bed occupancy visualization
   - Recent activity feed
   - Inventory alerts

3. **Patient Management**
   - Patient registration
   - Admission/discharge tracking
   - Medical history
   - Search functionality

4. **Doctor Management**
   - Doctor profiles
   - Specialization tracking
   - Availability status
   - Schedule management

5. **Bed Management**
   - Real-time bed status (ICU/General/Emergency)
   - Visual bed grid
   - Bed assignment/release
   - Occupancy tracking

6. **Appointment System**
   - Appointment booking
   - Date-based filtering
   - Status tracking
   - Doctor-patient scheduling

7. **Inventory Management**
   - Stock tracking
   - Low-stock alerts
   - Expiry date monitoring
   - Category management

8. **Equipment Management**
   - Equipment tracking
   - Status monitoring
   - Maintenance scheduling
   - Location tracking

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (via Prisma ORM)
- **Authentication**: JWT + bcrypt
- **API**: RESTful

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Date Handling**: date-fns

## 📁 Project Structure

```
HospitalResourceManagement/
├── server/                 # Backend
│   ├── prisma/
│   │   └── schema.prisma  # Database schema
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── middleware/    # Auth middleware
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utility functions
│   │   ├── app.js         # Express app
│   │   ├── server.js      # Server entry point
│   │   └── seed.js        # Database seeder
│   ├── .env               # Environment variables
│   └── package.json
│
├── client/                # Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   └── layout/    # Layout components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── lib/           # API client
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── .env.local         # Environment variables
│   ├── tailwind.config.js # Tailwind configuration
│   └── package.json
│
└── README.md
```

## 🔧 Available Scripts

### Backend (server/)
- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:push` - Push schema to database
- `npm run prisma:studio` - Open Prisma Studio

### Frontend (client/)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive**: Works on desktop, tablet, and mobile
- **Animations**: Smooth transitions and micro-interactions
- **Dark Accents**: Premium color palette
- **Real-time Updates**: Live data with React Query
- **Loading States**: Skeleton screens and spinners
- **Error Handling**: User-friendly error messages

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- Input validation
- SQL injection prevention (Prisma ORM)

## 📊 Database Schema

The system uses the following main models:
- User (with roles: ADMIN, DOCTOR, NURSE, STAFF)
- Doctor (linked to User)
- Patient
- Bed (ICU, GENERAL, EMERGENCY)
- BedAssignment
- Appointment
- InventoryItem
- Equipment
- Schedule
- ActivityLog

## 🐛 Troubleshooting

### Backend won't start
- Ensure all dependencies are installed: `npm install`
- Check if port 5000 is available
- Verify `.env` file exists
- Run `npx prisma generate` and `npx prisma db push`

### Frontend won't start
- Ensure all dependencies are installed: `npm install`
- Check if port 5173 is available
- Verify `.env.local` file exists
- Clear browser cache

### Database issues
- Delete `dev.db` file and run `npx prisma db push` again
- Run `npm run seed` to repopulate data

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `POST /api/patients/:id/admit` - Admit patient
- `POST /api/patients/:id/discharge` - Discharge patient

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create doctor
- `PUT /api/doctors/:id` - Update doctor

### Beds
- `GET /api/beds` - Get all beds
- `POST /api/beds/:id/assign` - Assign bed
- `POST /api/beds/:id/release` - Release bed

### Appointments
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Book appointment
- `PUT /api/appointments/:id` - Update appointment

### Inventory
- `GET /api/inventory` - Get inventory items
- `POST /api/inventory` - Add inventory item
- `PATCH /api/inventory/:id/stock` - Update stock

### Equipment
- `GET /api/equipment` - Get equipment
- `POST /api/equipment` - Add equipment
- `PATCH /api/equipment/:id/status` - Update status

### Dashboard
- `GET /api/dashboard/stats` - Get statistics
- `GET /api/dashboard/activities` - Get recent activities
- `GET /api/dashboard/beds/occupancy` - Get bed occupancy

## 🚀 Deployment

### Backend
1. Set `NODE_ENV=production` in `.env`
2. Update `DATABASE_URL` for production database (PostgreSQL recommended)
3. Run `npm run build` if using TypeScript
4. Deploy to your preferred platform (Heroku, Railway, Render, etc.)

### Frontend
1. Update `VITE_API_URL` in `.env.local` to production API URL
2. Run `npm run build`
3. Deploy `dist/` folder to Netlify, Vercel, or similar

## 📄 License

MIT

## 👥 Support

For issues or questions, please create an issue in the repository.
