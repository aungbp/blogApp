"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getPosts } from "../../post_service";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const router = useRouter();

  const fetchData = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  useEffect(() => {
    const loadData = async () => {
      const data = await getPosts();
      setPosts(data);
    };

    loadData();
  }, []);

  const handleDelete = async (post) => {
    const confirmDelete = confirm("Delete this post?");
    if (!confirmDelete) return;

    await deletePost(post.id);
    fetchData();
  };

  const handleEdit = (post) => {
    router.push(`/posts/edit/${post.id}`);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h1>📚 Blog Posts</h1>

      {posts.length === 0 && <p>No posts available</p>}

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