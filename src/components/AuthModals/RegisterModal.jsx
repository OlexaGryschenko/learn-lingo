import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../schemas/authSchemas';
import { registerUser } from '../../services/authService';
import Modal from '../Modal/Modal';
import css from './AuthModal.module.css';

export default function RegisterModal({ onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values) => {
    try {
      setAuthError('');
      await registerUser(values);
      toast.success('Registration successful!');
      onClose();
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setAuthError('This email is already registered');
      } else {
        setAuthError('Registration failed. Please try again.');
      }
    }
  };

  return (
    <Modal onClose={onClose}>
      <div className={css.wrapper}>
        <h2 className={css.title}>Registration</h2>
        <p className={css.description}>
          Thank you for your interest in our platform! In order to register, we
          need some information. Please provide us with the following
          information
        </p>

        <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={css.inputsGroup}>
            <div className={css.field}>
              <input
                type="text"
                placeholder="Name"
                autoComplete="name"
                className={`${css.input} ${errors.name ? css.inputError : ''}`}
                {...register('name')}
              />
              {errors.name && (
                <p className={css.errorText}>{errors.name.message}</p>
              )}
            </div>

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
                  autoComplete="new-password"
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
            {isSubmitting ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </Modal>
  );
}