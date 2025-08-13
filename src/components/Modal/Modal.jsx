import clsx from "clsx";
import css from "./Modal.module.css";
export default function Modal({ isOpen, handleIsClosed }) {
  return (
    <div
      role="dialog"
      aria-hidden={!isOpen}
      className={clsx(css.modal, { [css.open]: isOpen })}
    >
      <button onClick={handleIsClosed} className={css.modalCloseBtn}></button>
      <h2 className={css.modalHeader}>Contacts</h2>
      <p className={css.modalText}>
        You can reach me through Telefram ang Instagrem
      </p>
      <ul className={css.modalList}>
        <li>
          <a
            className={`${css.modalIconsLink} ${css.headerFacebook}`}
            target="_blank"
            href=""
          >
            <span className={css.modalIcon}>
              <img src="../../../public/icons/linkedin.svg" alt="" />
            </span>
            <span>Facebook</span>
          </a>
        </li>
        <li>
          <a
            className={`${css.modalIconsLink} ${css.headerInstagram}`}
            target="_blank"
            href=""
          >
            <span className={css.modalIcon}>
              <img src="../../../public/icons/instagram.svg" alt="" />
            </span>
            <span>Instagram</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
