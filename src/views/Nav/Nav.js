import React from "react";
import "./Nav.scss";
import { Link, NavLink } from "react-router-dom";
class Nav extends React.Component {
    render() {
        return (
            <div class="topnav">
                <NavLink to="/" end>
                    Home
                </NavLink>
                <NavLink to="/todo">Todo</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/user">Users</NavLink>
            </div>
        );
    }
}
export default Nav;
