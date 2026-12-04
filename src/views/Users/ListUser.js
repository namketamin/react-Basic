import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ListUser.scss";
import { useNavigate } from "react-router-dom";

function ListUser() {
    const [listUsers, setListUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUsers = async () => {
            let res = await axios.get("https://reqres.in/api/users?page=1");
            setListUsers(res && res.data && res.data.data ? res.data.data : []);
        };
        fetchUsers();
    }, []);

    const handleViewDetailUser = (user) => {
        navigate(`/user/${user.id}`);
    };

    return (
        <div className="list-user-container">
            <div className="title">Fetch all list users</div>
            <div className="list-user-content">
                {listUsers &&
                    listUsers.length > 0 &&
                    listUsers.map((item, index) => {
                        return (
                            <div
                                className="child"
                                key={item.id}
                                onClick={() => handleViewDetailUser(item)}
                            >
                                {index + 1}-{item.first_name} {item.last_name}
                            </div>
                        );
                    })}
            </div>
        </div>
    );
}

export default ListUser;
