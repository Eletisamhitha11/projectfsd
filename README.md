# LearnVerse - Full Stack Learning Platform

A gamified programming learning platform with separate frontend and backend.

## Project Structure

```
projectfsd/
├── frontend/          # React/Vue/Angular frontend (static HTML/JS for now)
│   ├── index.html
│   ├── dashboard.html
│   ├── problems.html
│   ├── script.js
│   └── style.css
├── backend/           # Node.js/Express backend
│   ├── server.js
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   ├── .env
│   └── README.md
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/learnverse
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

4. Start MongoDB locally.

5. Seed the database:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm start
```

The backend will serve the frontend static files and API at `http://localhost:5000`.

### Frontend

The frontend is served statically by the backend. Open `http://localhost:5000` in your browser.

## Features

- User authentication (register/login)
- XP and leveling system
- Programming problems with difficulty levels
- Quiz submissions
- Progress tracking
- Responsive design

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Problems
- `GET /api/problems`
- `GET /api/problems/:id`
- `POST /api/problems/:id/submit`

### Users
- `GET /api/users/profile`
- `PUT /api/users/progress`
- `POST /api/users/quiz`

## Development

For development, you can run the backend with auto-restart:
```bash
cd backend
npm run dev
```

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Database**: MongoDB