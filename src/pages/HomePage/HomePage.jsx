import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero-girl.webp";
import css from "./HomePage.module.css";
import { STATS } from "../../constants/homeStats";

export default function HomePage() {
  return (
    <section className={css.section}>
      <div className="container container--wide">
        <div className={css.heroWrapper}>
          <div className={css.contentCard}>
            <h1 className={css.title}>
              Unlock your potential with the best{" "}
              <span className={css.highlight}>language</span> tutors
            </h1>

            <p className={css.description}>
              Embark on an Exciting Language Journey with Expert Language
              Tutors: Elevate your language proficiency to new heights by
              connecting with highly qualified and experienced tutors.
            </p>

            <Link to="/teachers" className={css.ctaButton}>
              Get started
            </Link>
          </div>

          <div className={css.mediaCard}>
            <img
              src={heroImg}
              alt="Smiling tutor"
              className={css.heroImage}
              width="339"
              height="339"
              fetchPriority="high"
            />
            <div className={css.laptop}>
              <svg
                className={css.appleLogo}
                width="46"
                height="56"
                aria-hidden="true"
              >
                <use href="/icons.svg#icon-apple" />
              </svg>
            </div>
          </div>
        </div>

        <div className={css.statsWrapper}>
          <ul className={css.statsList}>
            {STATS.map(({ id, value, label }) => (
              <li key={id} className={css.statsItem}>
                <span className={css.statsValue}>{value}</span>
                <span className={css.statsLabel}>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
