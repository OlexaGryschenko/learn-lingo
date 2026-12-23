# LearnLingo

A web application for finding and booking individual online lessons with foreign language tutors. Users can filter tutors by teaching language, student proficiency level, and hourly rate, save favorite tutors to a personal list, and book a trial lesson.

[Live Demo](https://learn-lingo-ten-kappa.vercel.app/)

## Key Features

- **Home Page (`/`):** Presents the platform's key advantages, statistics, and a call-to-action redirecting to the tutors catalog.
- **Tutors Catalog (`/teachers`):**
  - Paginated tutor cards rendered in batches of 4 with a **Load more** button.
  - Real-time filtering by teaching language, student proficiency level (`A1`–`C2`), and maximum hourly rate.
  - Expandable tutor cards (**Read more**) revealing detailed teaching experience and student reviews.
  - Trial lesson booking modal (**Book trial lesson**) with form validation.
- **Authentication (Firebase Authentication):** User registration with profile display name update, login, logout, and automatic session persistence across page reloads.
- **Favorites Page (`/favorites`):** Private route for authorized users displaying saved tutors, synchronized in real time with Firebase Realtime Database.

## Tech Stack

- **Frontend:** React 19, Vite, React Router (`react-router-dom`)
- **Forms & Validation:** React Hook Form (`react-hook-form`), Yup (`yup`), `@hookform/resolvers`
- **Backend / BaaS:** Firebase Authentication, Firebase Realtime Database
- **Styling:** CSS Modules, `modern-normalize`, CSS Custom Properties, SVG Sprite

## Project Structure

```text
learn-lingo/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   ├── AuthModals/
│   │   │   ├── AuthModal.module.css
│   │   │   ├── LoginModal.jsx
│   │   │   └── RegisterModal.jsx
│   │   ├── BookTrialModal/
│   │   │   ├── BookTrialModal.jsx
│   │   │   └── BookTrialModal.module.css
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.module.css
│   │   ├── Layout/
│   │   │   └── Layout.jsx
│   │   ├── Modal/
│   │   │   ├── Modal.jsx
│   │   │   └── Modal.module.css
│   │   ├── PrivateRoute/
│   │   │   └── PrivateRoute.jsx
│   │   ├── TeacherCard/
│   │   │   ├── TeacherCard.jsx
│   │   │   └── TeacherCard.module.css
│   │   └── TeachersFilters/
│   │       ├── TeachersFilters.jsx
│   │       └── TeachersFilters.module.css
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── AuthProvider.jsx
│   ├── hooks/
│   │   └── useAuth.js
│   ├── pages/
│   │   ├── FavoritesPage/
│   │   │   ├── FavoritesPage.jsx
│   │   │   └── FavoritesPage.module.css
│   │   ├── HomePage/
│   │   │   ├── HomePage.jsx
│   │   │   └── HomePage.module.css
│   │   └── TeachersPage/
│   │       ├── TeachersPage.jsx
│   │       └── TeachersPage.module.css
│   ├── schemas/
│   │   ├── authSchemas.js
│   │   └── trialSchema.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── favoritesService.js
│   │   ├── firebase.js
│   │   └── teachersService.js
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js

Database Structure (Firebase Realtime Database)
/teachers — collection of tutors (public read access).

/users/{uid}/favorites — list of favorite tutor IDs for each user (read/write access restricted to the authenticated owner uid).

Local Setup
Clone the repository:

Bash
git clone https://github.com/<your-username>/learn-lingo.git
cd learn-lingo
Install dependencies:

Bash
npm install
Create a .env file in the root directory and add your Firebase configuration keys:

Code snippet
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_DATABASE_URL=your_database_url
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
Start the development server:
``` 
Bash
npm run dev

Design & Technical Specification

* [Figma](https://www.figma.com/file/dewf5jVviSTuWMMyU3d8Mc/%D0%9F%D0%B5%D1%82-%D0%BF%D1%80%D0%BE%D1%94%D0%BA%D1%82-%D0%B4%D0%BB%D1%8F-%D0%9A%D0%A6?type=design&node-id=0-1&mode=design&t=jCmjSs9PeOjObYSc-0)

* [Technical Specification](https://docs.google.com/document/d/1WGT-ZjS4s9O_ZduxQY9idWiULGBEOYr3skZGNDzhe44/edit)


