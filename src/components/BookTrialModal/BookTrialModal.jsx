import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { bookTrialSchema } from '../../schemas/trialSchema';
import Modal from '../Modal/Modal';
import css from './BookTrialModal.module.css';

const REASONS = [
  'Career and business',
  'Lesson for kids',
  'Living abroad',
  'Exams and coursework',
  'Culture, travel or hobby',
];

export default function BookTrialModal({ teacher, onClose }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(bookTrialSchema),
    defaultValues: {
      reason: REASONS[0],
      fullName: '',
      email: '',
      phone: '',
    },
  });

  if (!teacher) return null;

  const fullName = `${teacher.name} ${teacher.surname}`;

  const onSubmit = () => {
    setIsSubmitted(true);
  };

  const targetLanguage = teacher.languages?.[0] || 'a new language';


  return (
    <Modal onClose={onClose}>
      <div className={css.wrapper}>
        <h2 className={css.title}>Book trial lesson</h2>
        <p className={css.description}>
          Our experienced tutor will assess your current language level, discuss
          your learning goals, and tailor the lesson to your specific needs.
        </p>

        <div className={css.teacherInfo}>
          <img
            src={teacher.avatar_url}
            alt={fullName}
            className={css.avatar}
            width="44"
            height="44"
          />
          <div>
            <span className={css.teacherLabel}>Your teacher</span>
            <p className={css.teacherName}>{fullName}</p>
          </div>
        </div>

        {isSubmitted ? (
          <div className={css.successBox}>
            <p className={css.successTitle}>Trial lesson booked!</p>
            <p className={css.successText}>
              We have sent the confirmation details for your session with{' '}
              <strong>{fullName}</strong> to your email.
            </p>
            <button type="button" className={css.submitBtn} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            <fieldset className={css.fieldset}>
              <legend className={css.legend}>
                What is your main reason for learning {targetLanguage}?
              </legend>

              <div className={css.radioGroup}>
                {REASONS.map((reason) => (
                  <label key={reason} className={css.radioLabel}>
                    <input
                      type="radio"
                      value={reason}
                      className={css.radioInput}
                      {...register('reason')}
                    />
                    <span className={css.radioCustom} />
                    <span>{reason}</span>
                  </label>
                ))}
              </div>

              {errors.reason && (
                <p className={css.errorText}>{errors.reason.message}</p>
              )}
            </fieldset>

            <div className={css.inputsGroup}>
              <div className={css.field}>
                <input
                  type="text"
                  placeholder="Full Name"
                  className={`${css.input} ${errors.fullName ? css.inputError : ''}`}
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p className={css.errorText}>{errors.fullName.message}</p>
                )}
              </div>

              <div className={css.field}>
                <input
                  type="email"
                  placeholder="Email"
                  className={`${css.input} ${errors.email ? css.inputError : ''}`}
                  {...register('email')}
                />
                {errors.email && (
                  <p className={css.errorText}>{errors.email.message}</p>
                )}
              </div>

              <div className={css.field}>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className={`${css.input} ${errors.phone ? css.inputError : ''}`}
                  {...register('phone')}
                />
                {errors.phone && (
                  <p className={css.errorText}>{errors.phone.message}</p>
                )}
              </div>
            </div>

            <button type="submit" className={css.submitBtn}>
              Book
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}