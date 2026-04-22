import React, { useState } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [show, setShow] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShow(true);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <h2>Signup Form</h2>

      <button onClick={() => setDark(!dark)}>
        Toggle Dark Mode
      </button>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <div>
          <label>
            <input type="radio" name="gender" required /> Male
          </label>
          <label>
            <input type="radio" name="gender" /> Female
          </label>
        </div>

        <label>
          <input type="checkbox" required /> I agree
        </label>

        <button type="submit">Signup</button>
      </form>

      {/* Modal */}
      {show && (
        <div className="modal">
          <div className="box">
            <p>Signup Successful!</p>
            <button onClick={() => setShow(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;