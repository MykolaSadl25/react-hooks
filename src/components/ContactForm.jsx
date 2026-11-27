
import { useState, useEffect } from "react";
import { nanoid } from "nanoid";


function ContactForm({ handleSumbitApp, closeModal }) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (!name.trim() || !phoneNumber.trim()) return;

    const data = {
      ID: nanoid(5),
      name: name.trim(),
      number: phoneNumber.trim(),
    };

    handleSumbitApp(data);
    setName("");
    setPhoneNumber("");
    closeModal();
  };

  const closeModalOnBackdrop = (evt) => {
    if (evt.target === evt.currentTarget) {
      closeModal();
    }
  };

  const closeModalOnEsc = (evt) => {
    if (evt.key === "Escape") {
      closeModal();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", closeModalOnEsc);

    return () => {
      window.removeEventListener("keydown", closeModalOnEsc);
    };
  }, []);

  return (
    <div className="backdrop" onClick={closeModalOnBackdrop}>
      <div className="modal">
        <button
          className="modal-close"
          type="button"
          onClick={closeModal}
        >
          &times;
        </button>

        <h2 className="modal-title">Add new contact</h2>
        <p className="modal-description">
          Fill in the information below
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <label className="form-label">
            Full name
            <input
              className="form-input"
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(evt) => setName(evt.target.value)}
              required
            />
          </label>

          <label className="form-label">
            Phone number
            <input
              className="form-input"
              type="tel"
              placeholder="+380..."
              value={phoneNumber}
              onChange={(evt) => setPhoneNumber(evt.target.value)}
              required
            />
          </label>

          <button className="submit-btn" type="submit">
            Add contact
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
