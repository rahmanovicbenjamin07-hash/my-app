import { useState } from "react";
import "./Form.css";

function Form({ onAdd }) {
  const [inputValue, setinputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents reloading of the page
    if (!inputValue.trim()) return; // Prevents empty or whitespace-only tasks
    onAdd(inputValue);
    setinputValue("");
  };

  return (
    <div className="Form-wrapper">
      <form onSubmit={handleSubmit} className="Form-block">
        <input
          className="Form-input"
          type="text"
          placeholder="Add New Task"
          value={inputValue}
          onChange={(e) => setinputValue(e.target.value)}
        />
        <button className="Form-submit-button" type="submit">
          Add
        </button>
      </form>
    </div>
  );
}

export default Form;
