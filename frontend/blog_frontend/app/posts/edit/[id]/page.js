"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import PostForm from "@/components/PostCard/PostForm";

export default function EditPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/posts/${id}/`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [id]);

  const handleUpdate = async (formData) => {
    await fetch(`http://localhost:8000/api/posts/${id}/`, {
      method: "PUT",
      body: formData,
    });

    router.push("/posts");
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>Edit Post</h1>
      <PostForm initialData={post} onSubmit={handleUpdate} />
    </div>
  );
}