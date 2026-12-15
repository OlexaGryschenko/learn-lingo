# LearnLingo

Вебзастосунок для пошуку та бронювання індивідуальних онлайн-занять із викладачами іноземних мов. Користувачі можуть фільтрувати викладачів за мовою викладання, рівнем знань учнів та вартістю заняття, зберігати обраних репетиторів у власному кабінеті та бронювати пробний урок.

[Live Demo](https://learn-lingo-ten-kappa.vercel.app/)

## Основний функціонал

- **Головна сторінка (`/`):** презентація переваг платформи, статистика та перехід до каталогу викладачів.
- **Каталог викладачів (`/teachers`):**
  - Пагінація з порційним відображенням карток (по 4 картки) та кнопкою **Load more**.
  - Фільтрація в реальному часі за мовою викладання, рівнем підготовки (`A1`–`C2`) та максимальною ціною за годину.
  - Детальна інформація про досвід викладача та відгуки студентів по кліку на **Read more**.
  - Модальне вікно бронювання пробного уроку (**Book trial lesson**) з валідацією форми.
- **Автентифікація (Firebase Authentication):** реєстрація з оновленням профілю користувача, вхід, вихід та автоматичне відновлення сесії після перезавантаження сторінки.
- **Приватна сторінка «Обране» (`/favorites`):** захищений маршрут для авторизованих користувачів із синхронізацією списку обраних викладачів у Firebase Realtime Database.

## Технології

- **Frontend:** React 19, Vite, React Router (`react-router-dom`)
- **Форми та валідація:** React Hook Form (`react-hook-form`), Yup (`yup`), `@hookform/resolvers`
- **Backend / BaaS:** Firebase Authentication, Firebase Realtime Database
- **Стилізація:** CSS Modules, `modern-normalize`, CSS Custom Properties, SVG-спрайт

## Структура бази даних (Firebase Realtime Database)

- `/teachers` — колекція викладачів (публічне читання).
- `/users/{uid}/favorites` — список ідентифікаторів обраних викладачів конкретного користувача (читання та запис лише для власника `uid`).

Структура проєкту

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
├── .env
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Локальний запуск

1. Клонуйте репозиторій:

   ```bash
   git clone https://github.com/<your-username>/learn-lingo.git
   cd learn-lingo
   ```
2. Встановіть залежності:
   **Bash**

   ```shell
   npm install
   ```
3. Створіть файл `.env` у корені проєкту та додайте змінні конфігурації Firebase:
   **Code snippet**

   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_DATABASE_URL=your_database_url
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
4. Запустіть сервер розробки:
   **Bash**

   ```shell
   npm run dev
   ```

## Макет та технічне завдання

* [Макет у Figma](https://www.figma.com/file/dewf5jVviSTuWMMyU3d8Mc/%D0%9F%D0%B5%D1%82-%D0%BF%D1%80%D0%BE%D1%94%D0%BA%D1%82-%D0%B4%D0%BB%D1%8F-%D0%9A%D0%A6?type=design&node-id=0-1&mode=design&t=jCmjSs9PeOjObYSc-0)
* [Технічне завдання](https://docs.google.com/document/d/1WGT-ZjS4s9O_ZduxQY9idWiULGBEOYr3skZGNDzhe44/edit)
