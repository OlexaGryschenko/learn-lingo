import { ref, get, set, remove } from 'firebase/database';
import { db } from './firebase';

export const fetchUserFavorites = async (uid) => {
  if (!uid) return [];

  const favoritesRef = ref(db, `users/${uid}/favorites`);
  const snapshot = await get(favoritesRef);

  if (!snapshot.exists()) return [];

  const data = snapshot.val();
  return Object.keys(data);
};

export const addTeacherToFavorites = async (uid, teacherId) => {
  if (!uid || !teacherId) return;

  const itemRef = ref(db, `users/${uid}/favorites/${teacherId}`);
  await set(itemRef, true);
};

export const removeTeacherFromFavorites = async (uid, teacherId) => {
  if (!uid || !teacherId) return;

  const itemRef = ref(db, `users/${uid}/favorites/${teacherId}`);
  await remove(itemRef);
};