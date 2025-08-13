import { useState } from "react";
import css from "./App.module.css";
import Header from "./components/Header/Header";
import Modal from "./components/Modal/Modal";
function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && (
        <button
          onClick={() => setIsOpen(false)}
          className={css.modalBg}
        ></button>
      )}
      <Header handleIsOpen={() => setIsOpen(true)} />
      <Modal isOpen={isOpen} handleIsClosed={() => setIsOpen(false)} />
    </>
  );
}

export default App;
