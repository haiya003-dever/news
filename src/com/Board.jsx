import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { db } from "../firebase";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import List from "../com/List";
import "bootstrap/dist/css/bootstrap.min.css";

function Board() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "posts"), {
      title,
      content,
      createdAt: serverTimestamp(),
    });
    setTitle("");
    setContent("");
  };
  return (
    <>
      <h2>QnA</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>제목</Form.Label>
          <Form.Control
            type="text"
            placeholder="제목을 입력해주세요"
            value={title}
            onChange={(e) => {
              return setTitle(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>내용</Form.Label>
          <Form.Control
            as="textarea"
            rows={10}
            value={content}
            onChange={(e) => {
              return setContent(e.target.value);
            }}
          />
        </Form.Group>
        <div className="wrapBtn">
          <Button className="boardBtn" variant="primary" type="submit">
            글쓰기
          </Button>
        </div>
      </Form>
      <List />
    </>
  );
}
export default Board;
