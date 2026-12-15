import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TeachersFilters from '../../components/TeachersFilters/TeachersFilters';
import TeacherCard from '../../components/TeacherCard/TeacherCard';
import css from './FavoritesPage.module.css';

const ITEMS_PER_PAGE = 4;

export default function FavoritesPage({
  teachers = [],
  favoriteIds = [],
  isLoading = false,
  error = null,
  onToggleFavorite,
  onOpenTrialModal,
}) {
  const [filters, setFilters] = useState({
    language: 'All languages',
    level: 'All levels',
    price: 'All prices',
  });
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const favoriteTeachers = useMemo(() => {
    return teachers.filter((teacher) => favoriteIds.includes(teacher.id));
  }, [teachers, favoriteIds]);

  const filteredTeachers = useMemo(() => {
    return favoriteTeachers.filter((teacher) => {
      const matchLang =
        filters.language === 'All languages' ||
        teacher.languages?.includes(filters.language);

      const matchLevel =
        filters.level === 'All levels' ||
        teacher.levels?.includes(filters.level);

      const matchPrice =
        filters.price === 'All prices' ||
        Number(teacher.price_per_hour) <= Number(filters.price);

      return matchLang && matchLevel && matchPrice;
    });
  }, [favoriteTeachers, filters]);

  const visibleTeachers = useMemo(() => {
    return filteredTeachers.slice(0, visibleCount);
  }, [filteredTeachers, visibleCount]);

  const hasMore = visibleCount < filteredTeachers.length;

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  return (
    <section className={css.section}>
      <div className="container">
        <h1 className="visually-hidden">Favorite Tutors</h1>

        {isLoading && <p className={css.statusText}>Loading favorite tutors...</p>}

        {error && (
          <p className={css.errorText}>
            Failed to load tutors. Please try again later.
          </p>
        )}

        {!isLoading && !error && favoriteTeachers.length === 0 && (
          <div className={css.emptyState}>
            <p className={css.statusText}>
              You haven&apos;t added any tutors to your favorites yet.
            </p>
            <Link to="/teachers" className={css.browseLink}>
              Browse tutors
            </Link>
          </div>
        )}

        {!isLoading && !error && favoriteTeachers.length > 0 && (
          <>
            <TeachersFilters filters={filters} onChange={handleFilterChange} />

            {filteredTeachers.length === 0 ? (
              <p className={css.statusText}>
                No favorite tutors found matching your selected filters.
              </p>
            ) : (
              <>
                <ul className={css.teachersList}>
                  {visibleTeachers.map((teacher) => (
                    <li key={teacher.id}>
                      <TeacherCard
                        teacher={teacher}
                        isFavorite={true}
                        selectedLevel={
                          filters.level === 'All levels' ? '' : filters.level
                        }
                        onToggleFavorite={onToggleFavorite}
                        onOpenTrialModal={onOpenTrialModal}
                      />
                    </li>
                  ))}
                </ul>

                {hasMore && (
                  <button
                    type="button"
                    className={css.loadMoreBtn}
                    onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                  >
                    Load more
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}