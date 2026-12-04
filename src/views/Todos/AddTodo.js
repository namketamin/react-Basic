import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

function AddTodo(props) {
    const [title, setTitle] = useState("");
    const handleOnChangeTitle = (event) => {
        setTitle(event.target.value);
    };

    const handleAddTodo = () => {
        if (!title.trim()) {
            toast.error("Missing title todo");

            return;
        }
        let todo = {
            id: Math.floor(Math.random() * 10000),
            title,
        };
        props.addNewTodo(todo);
        setTitle("");
    };

    return (
        <div className="add-todo">
            <input type="text" value={title} onChange={handleOnChangeTitle} />
            <button type="button" className="add" onClick={handleAddTodo}>
                Add
            </button>
        </div>
    );
}
export default AddTodo;
