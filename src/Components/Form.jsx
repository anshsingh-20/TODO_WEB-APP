import React, { useState } from "react";
import styles from "./Form.module.css";

export default function Form({ todos, setTodos }) {
  // const [todo, setTodo] = useState("");
  const [todo, setTodo] = useState({ name: "", done: "false" });
  function handleSubmit(e) {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo({ name: "", done: "false" });
  }
  return (
    <form className={styles.todoform} onSubmit={handleSubmit}>
      <div className={styles.formContainer}>
        {" "}
        <input
          className={styles.modernInput}
          onChange={(e) => {
            setTodo({ name: e.target.value, done: false });
          }}
          type="text"
          value={todo.name}
          placeholder="enter your task here..."
        />
        <button className={styles.modernButton} type="submit">
          Add
        </button>
      </div>
    </form>
  );
}
