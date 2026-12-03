import logo from "./logo.svg";
import "./App.scss";
import MyComponent from "./Example/MyComponent";
import ListTodo from "./Todos/ListTodo";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Nav from "./Nav/Nav";
import Home from "./Example/Home";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ListUser from "./Users/ListUser";
import DetailUser from "./Users/DetailUser";

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <header className="App-header">
                    <Nav />
                    <img src={logo} className="App-logo" alt="logo" />
                    <p>Simple Todo Apps with React.js</p>

                    <Routes>
                        <Route path="/" exact element={<Home />} />
                        <Route path="/todo" element={<ListTodo />} />
                        <Route path="/about" element={<MyComponent />} />
                        <Route path="/user" exact element={<ListUser />} />
                        <Route path="/user/:id" element={<DetailUser />} />
                    </Routes>
                </header>
            </div>
        </BrowserRouter>
    );
}

export default App;
