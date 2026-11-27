
import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import FilterInput from "./components/FilterInput";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [contacts, setContacts] = useLocalStorage("contacts", [
    { ID: 1, name: "Іван Петренко", number: "+380501234567" },
    { ID: 2, name: "Марія Коваленко", number: "+380672345678" },
    { ID: 3, name: "Олег Шевченко", number: "+380933456789" },
  ]);

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((item) => item.ID !== id));
  };

  const handleFilter = (searchValue) => {
    setName(searchValue);
  };

  const handleAppSubmit = (data) => {
    setContacts((prev) => [...prev, data]);
  };

  const openModal = () => {
    setModalOpen((prev) => !prev);
  };

  const filterContacts = contacts.filter((item) =>
    item.name.toLowerCase().includes(name.toLowerCase().trim())
  );

  return (
    <main className="app">
      <section className="contacts-container">
        <header className="app-header">
          <div>
            <h1 className="app-title">Contact Book</h1>
            <p className="app-subtitle">
              Manage your contacts in one place
            </p>
          </div>

          <button
            className="add-contact-btn"
            onClick={openModal}
            type="button"
          >
            + Add contact
          </button>
        </header>

        <div className="contacts-content">
          <div className="contacts-heading">
            <h2>My Contacts</h2>
            <span className="contacts-count">
              {contacts.length} contacts
            </span>
          </div>

          <FilterInput filter={handleFilter} />

          {filterContacts.length > 0 ? (
            <ContactList
              onDelete={handleDelete}
              contacts={filterContacts}
            />
          ) : (
            <p className="empty-message">
              No contacts found
            </p>
          )}
        </div>
      </section>

      {modalOpen && (
        <ContactForm
          closeModal={openModal}
          handleSumbitApp={handleAppSubmit}
        />
      )}
    </main>
  );
}

export default App;


// const [count,setCount] = useState(0)
// const [name,setName]= useState("")

// {/* <button onClick={handleMinus}>-</button>
// <p>{count}</p>
// <button onClick={handlePlus}>+</button>

// <input value={name} onChange={handleInput} type="text"  placeholder='enter your name'/>
// // <p>Hello:{name?name:"unknown user"}</p>
// componentDidMount
// useEffect(()=>{
//   console.log("Component did mount");

// },[])

// componentDidUpdate
// useEffect(()=>{
//   console.log("Component did update");

// },[count,name])

// componentWillUnmount
// useEffect(()=>{
//   console.log('component will unmount');
//   return ()=>{
//     window.removeEventListener("keydown",()=>{

//     })
//   }
// })
// const handleMinus = ()=>{
//   setCount((prev)=>prev-1)
// }
// const handlePlus = ()=>{
// setCount((prev)=>prev+1)
// }
// const handleInput = (evt)=>{
//   setName(evt.target.value)
// }
