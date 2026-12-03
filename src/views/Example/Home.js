import React from "react";
import { useNavigate } from "react-router-dom";
import Color from "../HOC/Color";

class Home extends React.Component {
    componentDidMount() {
        setTimeout(() => {
            this.props.navigate("/todo");
        }, 3000);
    }

    render() {
        return <div>Hello</div>;
    }
}

function HomeWrapper() {
    const navigate = useNavigate();

    return <Home navigate={navigate} />;
}

export default Color(HomeWrapper);
