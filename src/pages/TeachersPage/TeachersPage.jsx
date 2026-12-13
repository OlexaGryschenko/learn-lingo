import { useState, useMemo } from 'react';
import TeachersFilters from '../../components/TeachersFilters/TeachersFilters';
import TeacherCard from '../../components/TeacherCard/TeacherCard';
import css from './TeachersPage.module.css';

const ITEMS_PER_PAGE = 4;

export default function TeachersPage({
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

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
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
  }, [teachers, filters]);

  const visibleTeachers = useMemo(() => {
    return filteredTeachers.slice(0, visibleCount);
  }, [filteredTeachers, visibleCount]);

  const hasMore = visibleCount < filteredTeachers.length;

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <section className={css.section}>
      <div className="container">
        <h1 className="visually-hidden">Language Tutors</h1>

        <TeachersFilters filters={filters} onChange={handleFilterChange} />

        {isLoading && <p className={css.statusText}>Loading tutors...</p>}

        {error && (
          <p className={css.errorText}>
            Failed to load tutors. Please try again later.
          </p>
        )}

        {!isLoading && !error && filteredTeachers.length === 0 && (
          <p className={css.statusText}>
            No tutors found matching your selected filters.
          </p>
        )}

        {!isLoading && !error && visibleTeachers.length > 0 && (
          <>
            <ul className={css.teachersList}>
              {visibleTeachers.map((teacher, index) => {
                const teacherId = teacher.id || `${teacher.name}-${teacher.surname}-${index}`;
                const isFavorite = favoriteIds.includes(teacherId);

                return (
                  <li key={teacherId}>
                    <TeacherCard
                      teacher={{ ...teacher, id: teacherId }}
                      isFavorite={isFavorite}
                      selectedLevel={
                        filters.level === 'All levels' ? '' : filters.level
                      }
                      onToggleFavorite={onToggleFavorite}
                      onOpenTrialModal={onOpenTrialModal}
                    />
                  </li>
                );
              })}
            </ul>

            {hasMore && (
              <button
                type="button"
                className={css.loadMoreBtn}
                onClick={handleLoadMore}
              >
                Load more
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}