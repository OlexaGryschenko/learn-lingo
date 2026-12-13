import {
  ref,
  get,
  query,
  orderByKey,
  startAfter,
  limitToFirst,
} from 'firebase/database';
import { db } from './firebase';

const TEACHERS_PATH = 'teachers';

const normalizeTeachers = (snapshotVal) => {
  if (!snapshotVal) return [];

  if (Array.isArray(snapshotVal)) {
    return snapshotVal
      .map((item, index) => (item ? { ...item, id: String(index) } : null))
      .filter(Boolean);
  }

  return Object.entries(snapshotVal).map(([key, value]) => ({
    ...value,
    id: key,
  }));
};

export const fetchAllTeachers = async () => {
  const dbRef = ref(db, TEACHERS_PATH);
  const snapshot = await get(dbRef);

  if (!snapshot.exists()) return [];

  return normalizeTeachers(snapshot.val());
};

export const fetchTeachersPage = async ({
  lastKey = null,
  pageSize = 4,
} = {}) => {
  const baseRef = ref(db, TEACHERS_PATH);

  const teachersQuery = lastKey
    ? query(
        baseRef,
        orderByKey(),
        startAfter(String(lastKey)),
        limitToFirst(pageSize)
      )
    : query(baseRef, orderByKey(), limitToFirst(pageSize));

  const snapshot = await get(teachersQuery);

  if (!snapshot.exists()) {
    return { items: [], lastKey: null, hasMore: false };
  }

  const items = normalizeTeachers(snapshot.val());
  const nextLastKey = items.length > 0 ? items[items.length - 1].id : null;

  return {
    items,
    lastKey: nextLastKey,
    hasMore: items.length === pageSize,
  };
};