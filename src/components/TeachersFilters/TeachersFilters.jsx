import { useState, useRef, useEffect } from 'react';
import css from './TeachersFilters.module.css';
import { LANGUAGES, LEVELS, PRICES } from '../../constants/filters';



function CustomSelect({ label, value, options, onChange, formatOption, widthClass }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={`${css.fieldGroup} ${widthClass}`} ref={selectRef}>
      <span className={css.label}>{label}</span>
      <div className={css.dropdownWrapper}>
        <button
          type="button"
          className={css.trigger}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className={css.triggerText}>
            {formatOption ? formatOption(value) : value}
          </span>
          <svg
            className={`${css.chevron} ${isOpen ? css.chevronOpen : ''}`}
            width="20"
            height="20"
          >
            <use href="/icons.svg#icon-chevron-down" />
          </svg>
        </button>

        {isOpen && (
          <ul className={css.menu} role="listbox">
            {options.map((option) => {
              const isSelected = option === value;
              return (
                <li
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  className={`${css.option} ${isSelected ? css.optionSelected : ''}`}
                  onClick={() => handleSelect(option)}
                >
                  {formatOption ? formatOption(option) : option}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function TeachersFilters({ filters, onChange }) {
  return (
    <div className={css.filtersContainer}>
      <CustomSelect
        label="Languages"
        value={filters.language}
        options={LANGUAGES}
        widthClass={css.langWidth}
        onChange={(language) => onChange({ ...filters, language })}
      />

      <CustomSelect
        label="Level of knowledge"
        value={filters.level}
        options={LEVELS}
        widthClass={css.levelWidth}
        onChange={(level) => onChange({ ...filters, level })}
      />

      <CustomSelect
        label="Price"
        value={filters.price}
        options={PRICES}
        widthClass={css.priceWidth}
        formatOption={(val) => (val === 'All prices' ? val : `${val} $`)}
        onChange={(price) => onChange({ ...filters, price })}
      />
    </div>
  );
}