# Task Scheduling & Notification Platform

A lightweight internal Task Scheduling Tool built with NestJS, Next.js, and Tailwind CSS. This platform allows managers to create, assign, and track tasks while monitoring user availability.

## 🚀 Features

### Backend (NestJS)
- **Task Management**: Full CRUD operations for tasks
- **User Management**: User creation, availability tracking
- **Authentication**: JWT-based authentication system
- **Database**: MySQL with TypeORM for data persistence
- **RESTful API**: Well-structured API endpoints
- **Search & Filtering**: Advanced task search capabilities

### Frontend (Next.js + TypeScript + Tailwind)
- **Admin Dashboard**: Clean, responsive interface
- **Task Board**: Kanban-style task management
- **User Management**: Toggle user availability
- **Task Assignment**: Modal-based task creation/editing
- **Authentication**: Secure login system
- **Real-time Updates**: Dynamic UI updates

## 🛠️ Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeORM** - Object-Relational Mapping
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **class-validator** - Data validation

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker and Docker Compose (optional)
- MySQL (if running locally)

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-scheduling-platform
   ```

2. **Start all services with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3002
   - MySQL: localhost:3306

### Option 2: Local Development

1. **Clone and setup**
   ```bash
   git clone <repository-url>
   cd task-scheduling-platform
   npm install
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your database credentials
   npm run seed  # Populate initial data
   npm run start:dev
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   cp env.local.example .env.local
   # Edit .env.local with your API URL
   npm run dev
   ```

4. **Setup Database**
   - Create MySQL database: `task_scheduler`
   - Update backend `.env` with your database credentials
   - Run the seeder: `npm run seed`

## 🔐 Default Credentials

The application comes with pre-configured users:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@taskmanager.com | admin123 |
| Manager | manager@taskmanager.com | manager123 |
| User | user1@taskmanager.com | user123 |
| User | user2@taskmanager.com | user123 |
| User | user3@taskmanager.com | user123 |

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile

### Task Endpoints
- `GET /tasks` - List all tasks (with filters)
- `GET /tasks/kanban` - Get tasks grouped by status
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### User Endpoints
- `GET /users` - List all users
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id/availability` - Toggle user availability

### Query Parameters
- `search` - Search tasks by title or description
- `status` - Filter by task status
- `assignedUserId` - Filter by assigned user

## 🎯 Usage

### For Managers/Admins

1. **Login** with admin or manager credentials
2. **Create Tasks**:
   - Click "Create Task" button
   - Fill in task details (title, description, due date, assignee)
   - Save the task

3. **Manage Tasks**:
   - View tasks in Kanban board (Pending, In Progress, Completed, Cancelled)
   - Drag and drop tasks between status columns
   - Edit or delete tasks using action buttons

4. **User Management**:
   - Navigate to "Users" section
   - Toggle user availability status
   - View user information and roles

### For Users

1. **Login** with user credentials
2. **View Assigned Tasks**:
   - See tasks assigned to you
   - Update task status as needed
   - View task details and due dates

## 🏗️ Project Structure

```
task-scheduling-platform/
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── entities/       # Database entities
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── services/      # Business logic
│   │   ├── controllers/   # API controllers
│   │   ├── guards/        # Authentication guards
│   │   ├── strategies/    # JWT strategy
│   │   └── seeders/       # Database seeders
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript types
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Docker orchestration
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=task_scheduler
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3002
```

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up --build -d

# Remove volumes (clean database)
docker-compose down -v
```

## 🧪 Development

### Backend Development
```bash
cd backend
npm run start:dev    # Start with hot reload
npm run build        # Build for production
npm run seed         # Run database seeder
npm run test         # Run tests
```

### Frontend Development
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## 🚀 Deployment

### Production Build
```bash
# Build both applications
npm run build

# Start production servers
npm run start:backend
npm run start:frontend
```

### Docker Production
```bash
# Build and start with Docker
docker-compose -f docker-compose.prod.yml up -d
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- SQL injection prevention (TypeORM)

## 📊 Database Schema

### Users Table
- `id` - Primary key
- `email` - Unique email address
- `password` - Hashed password
- `firstName` - User's first name
- `lastName` - User's last name
- `role` - User role (admin, manager, user)
- `isAvailable` - Availability status
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Tasks Table
- `id` - Primary key
- `title` - Task title
- `description` - Task description
- `status` - Task status (pending, in_progress, completed, cancelled)
- `dueDate` - Task due date
- `assignedUserId` - Foreign key to users table
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL is running
   - Verify database credentials in `.env`
   - Ensure database `task_scheduler` exists

2. **Authentication Issues**
   - Check JWT_SECRET is set
   - Verify token is being sent in requests
   - Check user credentials

3. **CORS Errors**
   - Verify FRONTEND_URL in backend `.env`
   - Check CORS configuration in main.ts

4. **Docker Issues**
   - Ensure Docker and Docker Compose are installed
   - Check if ports 3000, 3002, 3306 are available
   - Try `docker-compose down -v` to clean up

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## 🔄 Future Enhancements

- [ ] Real-time notifications with WebSockets
- [ ] Email notifications for task assignments
- [ ] Task comments and activity logs
- [ ] File attachments for tasks
- [ ] Advanced reporting and analytics
- [ ] Mobile app support
- [ ] Integration with external calendar systems

