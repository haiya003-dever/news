import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Board from "./com/Board";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>게시판만들기</h1>
              <Link to="/board">
                <Button variant="primary">게시판</Button>
              </Link>
            </>
          }
        ></Route>
        <Route path="/board" element={<Board />}></Route>
      </Routes>
    </>
  );
}

export default App;
