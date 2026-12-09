/* export default function App() {
  return (
    <main>
      <h1>LearnLingo</h1>
    </main>
  );
} */

  import { useEffect } from 'react';
import { ref, get } from 'firebase/database';
import { auth, db } from './services/firebase';

function App() {
  useEffect(() => {
    console.log('Auth instance:', auth.app.options.projectId);

    const checkDatabase = async () => {
      try {
        const snapshot = await get(ref(db, 'teachers/0'));
        if (snapshot.exists()) {
          console.log('DB connected. First teacher:', snapshot.val());
        } else {
          console.log('DB connected, but teachers/0 not found');
        }
      } catch (error) {
        console.error('Firebase DB error:', error);
      }
    };

    checkDatabase();
  }, []);

  return <h1>LearnLingo Firebase Check</h1>;
}

export default App;
