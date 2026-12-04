import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Navigate } from "react-router-dom";

function DetailUser() {
    const [user, setUser] = useState({});
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchUser = async () => {
            let res = await axios.get(`https://reqres.in/api/users/${id}`);
            setUser(res && res.data && res.data.data ? res.data.data : {});
        };
        fetchUser();
    }, [id]);

    const handleBackButton = () => {
        navigate(`/user`);
    };

    const isEmptyObj = Object.keys(user).length === 0;

    return (
        <>
            <div>Hello world from detail use with id:{id}</div>
            {isEmptyObj === false && (
                <>
                    <div>
                        User's name: {user.first_name}-{user.last_name}
                    </div>
                    <div>User's email: {user.email}</div>
                    <div>
                        <img src={user.avatar} />
                    </div>
                    <div>
                        <button type="button" onClick={handleBackButton}>
                            Back
                        </button>
                    </div>
                </>
            )}
        </>
    );
}

export default DetailUser;
