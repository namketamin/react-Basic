import React, { useEffect, useState } from "react";
import "./ListTodo.scss";
import AddTodo from "./AddTodo";
import { ToastContainer, toast } from "react-toastify";

function ListTodo() {
    const [listTodos, setListTodos] = useState([
        { id: "todo1", title: "Doing homework" },
        { id: "todo2", title: "Making homework" },
        { id: "todo3", title: "Fixing homework" },
    ]);
    const [editTodo, setEditTodo] = useState({});

    const addNewTodo = (todo) => {
        // let currentListTodo = this.state.listTodos;
        // currentListTodo.push(todo);

        setListTodos([...listTodos, todo]);

        toast.success("Add success!");
    };

    const handleDeleteTodo = (todo) => {
        let currentTodos = listTodos;
        currentTodos = currentTodos.filter((item) => item.id !== todo.id);
        setListTodos(currentTodos);
        console.log("check todo", todo);
        toast.success("Delete success!");
    };

    const handleEditTodo = (todo) => {
        //save
        if (editTodo.id === todo.id) {
            let listTodoCopy = [...listTodos];

            let objIndex = listTodoCopy.findIndex(
                (item) => item.id === todo.id,
            );

            listTodoCopy[objIndex] = {
                ...listTodoCopy[objIndex],
                title: editTodo.title,
            };

            setListTodos(listTodoCopy);
            setEditTodo({});

            toast.success("Update todo success!");
            return;
        }
        setEditTodo({ ...todo });
    };

    const handleOnChangeEditTodo = (event) => {
        let editTodoCopy = { ...editTodo };
        editTodoCopy.title = event.target.value;
        setEditTodo(editTodoCopy);
    };

    return (
        <>
            <div className="list-todo-container">
                <ToastContainer />
                <AddTodo addNewTodo={addNewTodo} />
                <div className="list-todo-content">
                    {listTodos &&
                        listTodos.length > 0 &&
                        listTodos.map((item, index) => {
                            return (
                                <div className="todo-child" key={item.id}>
                                    {editTodo.id === item.id ? (
                                        <span>
                                            {index + 1}-
                                            <input
                                                value={editTodo.title}
                                                onChange={
                                                    handleOnChangeEditTodo
                                                }
                                            />
                                        </span>
                                    ) : (
                                        <span>
                                            {index + 1}-{item.title}
                                        </span>
                                    )}

                                    <button
                                        className="edit"
                                        onClick={() => handleEditTodo(item)}
                                    >
                                        {editTodo.id === item.id
                                            ? "Save"
                                            : "Edit"}
                                    </button>

                                    <button
                                        className="delete"
                                        onClick={() => handleDeleteTodo(item)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            );
                        })}
                </div>
            </div>
        </>
    );
}

export default ListTodo;
