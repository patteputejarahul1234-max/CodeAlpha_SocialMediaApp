import { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";
function Home() {
const [posts, setPosts] = useState([]);
const [username, setUsername] = useState("");
const [content, setContent] = useState("");
useEffect(() => {
    fetchPosts();
}, []);
const fetchPosts = async () => {
    try {
    const response = await axios.get(
        "http://localhost:5000/api/posts"
    );
        setPosts(response.data);
    } catch (error) {
        console.log(error);
    }
};
const createPost = async () => {
    try {
    await axios.post(
        "http://localhost:5000/api/posts/add",
        {
            username,
            content,
        }
    );
        alert("Post Created Successfully");
        fetchPosts();
        setUsername("");
        setContent("");
    } catch (error) {
        console.log(error);
    }
};
return (
    <div
    style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
    }}
    >
    <h1
        style={{
            textAlign: "center",
            fontSize: "60px",
            marginBottom: "40px",
        }}
    >
        Social Feed
    </h1>
    <div
        style={{
            marginBottom: "30px",
        }}
    >
        <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "320px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
        />

        <textarea
            placeholder="Write a post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "320px",
            height: "120px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
        />
        <button
            onClick={createPost}
        style={{
            padding: "12px 25px",
            backgroundColor: "#38bdf8",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
        }}
        >
            Create Post
        </button>
    </div>
    {posts.map((post) => (
        <PostCard
            key={post._id}
            post={post}
        />
    ))}
    </div>
);
}
export default Home;