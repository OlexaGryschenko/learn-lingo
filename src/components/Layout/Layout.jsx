import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import LoginModal from '../AuthModals/LoginModal';
import RegisterModal from '../AuthModals/RegisterModal';

export default function Layout() {
  const [activeAuthModal, setActiveAuthModal] = useState(null);

  return (
    <>
      <Header
        onOpenLogin={() => setActiveAuthModal('login')}
        onOpenRegister={() => setActiveAuthModal('register')}
      />
      <main>
        <Outlet />
      </main>

      {activeAuthModal === 'login' && (
        <LoginModal onClose={() => setActiveAuthModal(null)} />
      )}

      {activeAuthModal === 'register' && (
        <RegisterModal onClose={() => setActiveAuthModal(null)} />
      )}
    </>
  );
}