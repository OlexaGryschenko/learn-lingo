```markdown
# LearnLingo

A responsive React portfolio application for discovering, filtering, and booking online language tutors. Users can browse tutor profiles, save favorites, switch the visual theme, and submit trial lesson requests through a polished modal interface.

[Live Demo](https://learn-lingo-ten-kappa.vercel.app/) · [GitHub Repository](https://github.com/OlexaGryschenko/learn-lingo)

## Key Features

- **Responsive tutor catalog:** Browse tutor cards with language, proficiency, rating, lesson count, price, experience, and reviews.
- **Advanced filtering:** Filter tutors by teaching language, student level, and maximum hourly price with custom accessible dropdown controls.
- **Load-more pagination:** Show tutors in batches of four to keep the catalog compact and easy to scan.
- **Expanded teacher profiles:** Reveal full experience, student reviews, selected proficiency levels, and a trial lesson action.
- **Firebase authentication:** Register with a display name, log in, persist sessions, and log out.
- **Private favorites collection:** Save and remove favorite tutors, stored by user UID in Firebase Realtime Database.
- **Trial lesson booking:** Submit a validated booking form through a modal with separate teacher and user details.
- **Theme switcher:** Cycle between yellow, green, blue, pink, and peach palettes; the selected theme is persisted in `localStorage`.
- **Responsive navigation:** Use a mobile-friendly header menu, protected routes, portal-based modals, toast feedback, and keyboard-dismissable overlays.

## Tech Stack

- **Frontend:** React 19, React Router 7, Vite 8
- **Backend / BaaS:** Firebase Authentication, Firebase Realtime Database
- **Forms & Validation:** React Hook Form, Yup, `@hookform/resolvers`
- **Feedback:** React Hot Toast
- **Styling:** CSS Modules, CSS Custom Properties, `modern-normalize`, responsive layouts, SVG sprites
- **Code Quality:** ESLint 9 with React Hooks and React Refresh plugins

## Project Structure

```text
learn-lingo/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.svg
│   ├── icons.svg
│   └── og-image.jpg
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── hero-girl.webp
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
│   │   │   ├── Layout.jsx
│   │   │   └── Layout.module.css
│   │   ├── Modal/
│   │   │   ├── Modal.jsx
│   │   │   └── Modal.module.css
│   │   ├── PrivateRoute/
│   │   │   └── PrivateRoute.jsx
│   │   ├── TeacherCard/
│   │   │   ├── TeacherCard.jsx
│   │   │   └── TeacherCard.module.css
│   │   ├── TeachersFilters/
│   │   │   ├── TeachersFilters.jsx
│   │   │   └── TeachersFilters.module.css
│   │   └── ThemeDot/
│   │       ├── ThemeDot.jsx
│   │       └── ThemeDot.module.css
│   ├── constants/
│   │   ├── filters.js
│   │   ├── homeStats.js
│   │   └── themes.js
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
│   │   └── variables.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── README.md
├── README-ukr.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vercel.json
└── vite.config.js
```

## Routes

- `/` — product overview and key platform statistics
- `/teachers` — tutor catalog, filters, favorites, and trial booking
- `/favorites` — authenticated user's saved tutor collection

## Firebase Data Structure

```text
/teachers
  {teacherId}

/users/{uid}/favorites
  {teacherId}: true
```

Tutor records are available for public reading. Favorite data is stored separately for each authenticated Firebase user.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/OlexaGryschenko/learn-lingo.git
cd learn-lingo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a `.env` file in the project root. It is intentionally excluded by `.gitignore`.

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_DATABASE_URL=your_database_url
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Start the development server

```bash
npm run dev
```

The Vite development server will print the local URL in the terminal.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Design Resources

- [Figma Design](https://www.figma.com/design/dewf5jVviSTuWMMyU3d8Mc)
- [Technical Specification](https://docs.google.com/document/d/1WGT-ZjS4s9O_ZduxQY9idWiULGBEOYr3skZGNDzhe44/edit)
```
