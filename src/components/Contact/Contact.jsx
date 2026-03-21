import css from "./Contact.module.css";
import { FaUser, FaPhone } from "react-icons/fa";

export default function Contact({ contact, onDelete }) {
  return (
    <li className={css.item}>
      <div className={css.info}>
        <div className={css.row}>
          <span className={css.icon}><FaUser/></span>
          <span>{contact.name}</span>
        </div>
        <div className={css.row}>
          <span className={css.icon}><FaPhone/></span>
          <span>{contact.number}</span>
        </div>
      </div>
      <button
        className={css.button}
        onClick={() => onDelete(contact.id)}
      >
        Delete
      </button>
    </li>
  );
}