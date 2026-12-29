import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Button } from "react-bootstrap";
// import News from "./com/News";
import News2 from "./com/News2";
import Board from "./com/Board";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-regular-svg-icons";
import { faChalkboardUser } from "@fortawesome/free-solid-svg-icons";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <News /> */}
      <div className="btnMain">
        <Link className="page" to="/">
          홈 <FontAwesomeIcon className="icon" icon={faHouse} />
        </Link>
        <Link className="page" to="/Board">
          게시판 <FontAwesomeIcon className="icon" icon={faChalkboardUser} />
        </Link>
      </div>

      <Routes>
        <Route path="/" element={<News2 />}></Route>
        <Route path="/board" element={<Board />}></Route>
      </Routes>
    </>
  );
}

export default App;
