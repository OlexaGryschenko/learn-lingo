import { useState, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { fetchAllTeachers } from './services/teachersService';
import {
  fetchUserFavorites,
  addTeacherToFavorites,
  removeTeacherFromFavorites,
} from './services/favoritesService';
import Layout from './components/Layout/Layout';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Modal from './components/Modal/Modal';
import BookTrialModal from './components/BookTrialModal/BookTrialModal';
import HomePage from './pages/HomePage/HomePage';
import TeachersPage from './pages/TeachersPage/TeachersPage';
import FavoritesPage from './pages/FavoritesPage/FavoritesPage';

import styles from './App.module.css';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const { user } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthWarningOpen, setIsAuthWarningOpen] = useState(false);
  const [selectedTeacherForTrial, setSelectedTeacherForTrial] = useState(null);

  useEffect(() => {
    async function loadTeachers() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchAllTeachers();
        setTeachers(data);
      } catch (err) {
        setError(err.message || 'Failed to load teachers');
      } finally {
        setIsLoading(false);
      }
    }

    loadTeachers();
  }, []);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) {
        setFavoriteIds([]);
        setSelectedTeacherForTrial(null);
        setIsAuthWarningOpen(false);
        return;
      }

      try {
        const ids = await fetchUserFavorites(user.uid);
        setFavoriteIds(ids);
      } catch (err) {
        console.error(err);
      }
    }

    loadFavorites();
  }, [user]);

  const handleToggleFavorite = async (teacherId) => {
    if (!user) {
      setIsAuthWarningOpen(true);
      return;
    }

    const isAlreadyFavorite = favoriteIds.includes(teacherId);

    setFavoriteIds((prev) =>
      isAlreadyFavorite
        ? prev.filter((id) => id !== teacherId)
        : [...prev, teacherId]
    );

    try {
      if (isAlreadyFavorite) {
        await removeTeacherFromFavorites(user.uid, teacherId);
      } else {
        await addTeacherToFavorites(user.uid, teacherId);
      }
    } catch (err) {
      setFavoriteIds((prev) =>
        isAlreadyFavorite
          ? [...prev, teacherId]
          : prev.filter((id) => id !== teacherId)
      );
      console.error(err);
    }
  };

  return (
    <>
    <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="teachers"
            element={
              <TeachersPage
                teachers={teachers}
                favoriteIds={favoriteIds}
                isLoading={isLoading}
                error={error}
                onToggleFavorite={handleToggleFavorite}
                onOpenTrialModal={setSelectedTeacherForTrial}
              />
            }
          />
          <Route
            path="favorites"
            element={
              <PrivateRoute>
                <FavoritesPage
                  teachers={teachers}
                  favoriteIds={favoriteIds}
                  isLoading={isLoading}
                  error={error}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenTrialModal={setSelectedTeacherForTrial}
                />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

      {isAuthWarningOpen && (
        <Modal onClose={() => setIsAuthWarningOpen(false)}>
          <div className={styles.authWarning}>
            <h2 className={styles.authWarningTitle}>Authorization required</h2>
            <p>
              This feature is available only for authorized users. Please log in
              or register to save favorite teachers.
            </p>
          </div>
        </Modal>
      )}

      {selectedTeacherForTrial && (
        <BookTrialModal
          teacher={selectedTeacherForTrial}
          onClose={() => setSelectedTeacherForTrial(null)}
        />
      )}
    </>
  );
}