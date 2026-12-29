import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  doc,
  deleteDoc,
} from "firebase/firestore";
import Button from "react-bootstrap/Button";
function List() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
  }, []);

  const del = async (id) => {
    await deleteDoc(doc(db, "posts", id));
  };
  return (
    <>
      <h3 className="Lists">게시글</h3>
      <ul className="boardList">
        {posts.map((post) => {
          return (
            <>
              <li className="list">
                <h4> {post.title}</h4>
                <h4>
                  {post.content.length > 22
                    ? post.content.slice(0, 22) + "..."
                    : post.content}
                </h4>
                <div className="listBtn">
                  <Button
                    onClick={() => {
                      del(post.id);
                    }}
                    variant="primary"
                  >
                    삭제
                  </Button>
                </div>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
}
export default List;
