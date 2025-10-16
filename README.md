# QuizBro

A modern, interactive quiz application built with React, Firebase, and Tailwind CSS. Test your knowledge with trivia questions from the Open Trivia Database and track your progress over time.

## Features

- **User Authentication**: Secure login and registration with email/password or Google OAuth
- **Dynamic Quiz System**: 15 random trivia questions per quiz from various categories
- **Time-Based Scoring**: Earn up to 10 points per question based on answer speed
- **Real-Time Timer**: 15-second countdown for each question with visual circular progress
- **Interactive Dashboard**: Track your quiz history and performance statistics
- **Detailed Results**: Review all questions with your answers and correct solutions
- **Responsive Design**: Beautiful glassmorphism UI that works seamlessly on all devices
- **Protected Routes**: Secure access to quiz features for authenticated users only

## Demo

The app features:
- Landing page with live question previews
- User authentication with Firebase
- Interactive quiz interface with progress tracking
- Comprehensive results page with answer review
- Personal dashboard with performance metrics

## Tech Stack

- **Frontend**: React 19.1.1
- **Routing**: React Router DOM 7.9.4
- **Styling**: Tailwind CSS 4.1.14
- **Authentication**: Firebase 12.4.0
- **API**: Open Trivia Database API
- **Build Tool**: Vite 7.1.7
- **Icons**: React Icons 5.5.0

## Prerequisites

Before running this project, make sure you have:

- Node.js (version 20.19.0 or higher)
- npm or yarn package manager
- A Firebase project with Authentication enabled

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd quizbro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Email/Password authentication
   - Enable Google authentication (optional)
   - Get your Firebase configuration

4. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173`

## Project Structure

```
quizbro/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── AuthProvider.jsx      # Authentication context provider
│   │   ├── Dashboard.jsx         # User dashboard with stats
│   │   ├── Hero.jsx             # Landing page component
│   │   ├── Login.jsx            # Login page
│   │   ├── Navbar.jsx           # Navigation bar
│   │   ├── ProtectedRoute.jsx   # Route guard component
│   │   ├── Quiz.jsx             # Quiz interface
│   │   ├── Register.jsx         # Registration page
│   │   └── Result.jsx           # Results display
│   ├── App.css
│   ├── App.jsx                  # Main app component
│   ├── firebase.js              # Firebase configuration
│   ├── index.css                # Global styles
│   └── main.jsx                 # App entry point
├── .env                         # Environment variables (create this)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## How to Use

1. **Sign Up/Login**: Create an account or login with email/password or Google
2. **Dashboard**: View your quiz history and start a new quiz
3. **Take Quiz**: Answer 15 trivia questions within the time limit
4. **Scoring**: Each correct answer earns 5-10 points based on speed
5. **Review Results**: See your score, percentage, and detailed answer review
6. **Try Again**: Retake quizzes to improve your score

## Scoring System

- **Base Points**: 5 points for correct answer
- **Speed Bonus**: Up to 5 additional points based on answer speed
- **Total per Question**: 10 points maximum
- **Quiz Total**: 150 points maximum (15 questions × 10 points)
- **Timer**: 15 seconds per question

## Firebase Setup Guide

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Email/Password** provider
5. (Optional) Enable **Google** provider
6. Go to **Project Settings** → **General**
7. Scroll to **Your apps** and create a web app
8. Copy the configuration values to your `.env` file

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Reference

This project uses the [Open Trivia Database API](https://opentdb.com/api_config.php):
- Endpoint: `https://opentdb.com/api.php?amount=15`
- No authentication required
- Returns random trivia questions in JSON format

## UI Features

- **Glassmorphism Design**: Modern frosted glass effect
- **Gradient Animations**: Smooth color transitions
- **Responsive Layout**: Mobile-first design approach
- **Loading States**: Smooth transitions between states
- **Visual Feedback**: Color-coded correct/incorrect answers
- **Progress Indicators**: Real-time quiz progress tracking

## Security Features

- Protected routes for authenticated users only
- Firebase Authentication for secure user management
