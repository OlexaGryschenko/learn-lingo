import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../schemas/authSchemas';
import { loginUser } from '../../services/authService';
import Modal from '../Modal/Modal';
import css from './AuthModal.module.css';

export default function LoginModal({ onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values) => {
    try {
      setAuthError('');
      await loginUser(values);
      onClose();
    } catch (error) {
      if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/user-not-found' ||
        error.code === 'auth/wrong-password'
      ) {
        setAuthError('Invalid email or password');
      } else {
        setAuthError('Failed to log in. Please try again.');
      }
    }
  };

  return (
    <Modal onClose={onClose}>
      <div className={css.wrapper}>
        <h2 className={css.title}>Log In</h2>
        <p className={css.description}>
          Welcome back! Please enter your credentials to access your account and
          continue your search for a teacher.
        </p>

        <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={css.inputsGroup}>
            <div className={css.field}>
              <input
                type="email"
                placeholder="Email"
                autoComplete="email"
                className={`${css.input} ${errors.email ? css.inputError : ''}`}
                {...register('email')}
              />
              {errors.email && (
                <p className={css.errorText}>{errors.email.message}</p>
              )}
            </div>

            <div className={css.field}>
              <div className={css.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  autoComplete="current-password"
                  className={`${css.input} ${css.passwordInput} ${
                    errors.password ? css.inputError : ''
                  }`}
                  {...register('password')}
                />
                <button
                  type="button"
                  className={css.eyeBtn}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <svg className={css.eyeIcon} width="20" height="20">
                    <use
                      href={`/icons.svg#${
                        showPassword ? 'icon-eye' : 'icon-eye-off'
                      }`}
                    />
                  </svg>
                </button>
              </div>
              {errors.password && (
                <p className={css.errorText}>{errors.password.message}</p>
              )}
            </div>
          </div>

          {authError && <p className={css.firebaseError}>{authError}</p>}

          <button
            type="submit"
            className={css.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Log In'}
          </button>
        </form>
      </div>
    </Modal>
  );
}