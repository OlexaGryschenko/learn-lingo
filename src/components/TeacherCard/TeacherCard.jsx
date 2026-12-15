import { useState } from 'react';
import css from './TeacherCard.module.css';

export default function TeacherCard({
  teacher,
  isFavorite = false,
  selectedLevel = '',
  onToggleFavorite,
  onOpenTrialModal,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    name,
    surname,
    languages = [],
    levels = [],
    rating,
    reviews = [],
    price_per_hour,
    lessons_done,
    avatar_url,
    lesson_info,
    conditions = [],
    experience,
  } = teacher;

  const fullName = `${name} ${surname}`;
  const formattedConditions = Array.isArray(conditions)
    ? conditions.join(' ')
    : conditions;

  return (
    <article className={css.card}>
      <div className={css.avatarWrapper}>
        <img
          src={avatar_url}
          alt={fullName}
          className={css.avatar}
          width="96"
          height="96"
          loading="lazy"
        />
        <span className={css.onlineDot} aria-hidden="true" />
      </div>

      <div className={css.content}>
        <div className={css.topBar}>
          <div className={css.titleGroup}>
            <p className={css.subtitle}>Languages</p>
            <h2 className={css.name}>{fullName}</h2>
          </div>

          <div className={css.metaGroup}>
            <ul className={css.metaList}>
              <li className={css.metaItem}>
                <svg className={css.bookIcon} width="16" height="16">
                  <use href="/icons.svg#icon-book" />
                </svg>
                <span>Lessons online</span>
              </li>

              <li className={css.metaItem}>
                <span>Lessons done: {lessons_done}</span>
              </li>

              <li className={css.metaItem}>
                <svg className={css.starIcon} width="16" height="16">
                  <use href="/icons.svg#icon-star" />
                </svg>
                <span>Rating: {rating}</span>
              </li>

              <li className={css.metaItem}>
                <span>
                  Price / 1 hour:{' '}
                  <span className={css.priceValue}>{price_per_hour}$</span>
                </span>
              </li>
            </ul>

            <button
              type="button"
              className={`${css.favoriteBtn} ${isFavorite ? css.favoriteActive : ''}`}
              onClick={() => onToggleFavorite?.(teacher.id)}
              aria-label={
                isFavorite ? 'Remove from favorites' : 'Add to favorites'
              }
              aria-pressed={isFavorite}
            >
              <svg className={css.heartIcon} width="26" height="26">
                <use href="/icons.svg#icon-heart" />
              </svg>
            </button>
          </div>
        </div>

        <ul className={css.detailsList}>
          <li className={css.detailItem}>
            <span className={css.detailLabel}>Speaks: </span>
            <span className={`${css.detailValue} ${css.languagesValue}`}>
              {languages.join(', ')}
            </span>
          </li>

          <li className={css.detailItem}>
            <span className={css.detailLabel}>Lesson Info: </span>
            <span className={css.detailValue}>{lesson_info}</span>
          </li>

          <li className={css.detailItem}>
            <span className={css.detailLabel}>Conditions: </span>
            <span className={css.detailValue}>{formattedConditions}</span>
          </li>
        </ul>

        {!isExpanded ? (
          <button
            type="button"
            className={css.readMoreBtn}
            onClick={() => setIsExpanded(true)}
          >
            Read more
          </button>
        ) : (
          <div className={css.expandedSection}>
            <p className={css.experience}>{experience}</p>

            {reviews.length > 0 && (
              <ul className={css.reviewsList}>
                {reviews.map((review, index) => (
                  <li
                    key={`${review.reviewer_name}-${index}`}
                    className={css.reviewItem}
                  >
                    <div className={css.reviewerHeader}>
                      <div className={css.reviewerAvatar} aria-hidden="true">
                        {review.reviewer_name?.charAt(0).toUpperCase() || 'U'}
                      </div>

                      <div className={css.reviewerInfo}>
                        <p className={css.reviewerName}>
                          {review.reviewer_name}
                        </p>
                        <div className={css.reviewerRating}>
                          <svg className={css.starIcon} width="16" height="16">
                            <use href="/icons.svg#icon-star" />
                          </svg>
                          <span>
                            {Number(review.reviewer_rating).toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className={css.reviewComment}>{review.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <ul className={css.levelsList}>
          {levels.map((level, index) => {
            const isHighlighted = selectedLevel
              ? level === selectedLevel
              : index === 0;

            return (
              <li
                key={level}
                className={`${css.levelTag} ${isHighlighted ? css.levelTagActive : ''}`}
              >
                #{level}
              </li>
            );
          })}
        </ul>

        {isExpanded && (
          <button
            type="button"
            className={css.bookBtn}
            onClick={() => onOpenTrialModal?.(teacher)}
          >
            Book trial lesson
          </button>
        )}
      </div>
    </article>
  );
}