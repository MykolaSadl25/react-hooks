

function ContactList({ contacts, onDelete }) {
  return (
    <ul className="contacts-list">
      {contacts.map(({ ID, name, number }) => (
        <li className="contact-card" key={ID}>
          <div className="contact-info">
            <h2 className="contact-name">{name}</h2>
            <p className="contact-number">
              <span>☎</span> {number}
            </p>
          </div>

          <button
            className="delete-btn"
            type="button"
            onClick={() => onDelete(ID)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
