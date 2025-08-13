import { useState } from "react";
import css from "./Header.module.css";
export default function Header({ handleIsOpen }) {
  return (
    <header className={css.header}>
      <div className="container">
        <nav className={css.headerNav}>
          <ul className={css.headerList}>
            <li className={css.headerItem}>
              <a href="">About me</a>
            </li>
            <li className={css.headerItem}>
              <a href="">Service</a>
            </li>
            <li className={css.headerItem}>
              <a href="">Portfolio</a>
            </li>
            <li className={css.headerItem}>
              <a href="">Reviews</a>
            </li>
            <li className={css.headerItem}>
              <a href="">Garanties</a>
            </li>
          </ul>
          <button onClick={handleIsOpen} className={css.headerBtn}>
            Contact me
          </button>
          <ul className={css.headerIconsList}>
            <li>
              <a
                className={`${css.headerIconsLink} ${css.headerFacebook}`}
                target="_blank"
                href=""
              ></a>
            </li>
            <li>
              <a
                className={`${css.headerIconsLink} ${css.headerInstagram}`}
                target="_blank"
                href=""
              ></a>
            </li>
          </ul>
          <div className={css.switch}>
            <div className={`${css.theme} ${css.light}`}></div>
          </div>
        </nav>
      </div>
    </header>
  );
}
