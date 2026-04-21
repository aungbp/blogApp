"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getPosts, deletePost } from "../../post_service";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // 🔹 Fetch posts
  const fetchData = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.error("Error loading posts:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Load data on mount
  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Delete handler
  const handleDelete = async (post) => {
    const confirmDelete = confirm("Delete this post?");
    if (!confirmDelete) return;

    const success = await deletePost(post.id);

    if (success) {
      fetchData(); // refresh list
    } else {
      alert("Failed to delete post");
    }
  };

  // 🔹 Edit handler
  const handleEdit = (post) => {
    router.push(`/posts/edit/${post.id}`);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h1>📚 Blog Posts</h1>

      {/* ➕ Add Post */}
      <button onClick={() => router.push("/posts/create")}>
        ➕ Add Post
      </button>

      {/* 🔄 Loading state */}
      {loading && <p>Loading posts...</p>}

      {/* ❌ Empty state */}
      {!loading && posts.length === 0 && <p>No posts available</p>}

      {/* 📦 Posts list */}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}