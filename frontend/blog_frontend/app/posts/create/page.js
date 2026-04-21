"use client";

import { useRouter } from "next/navigation";
import PostForm from "@/components/PostCard/PostForm";

export default function CreatePostPage() {
  const router = useRouter();

  const handleCreate = async (formData) => {
    await fetch("http://localhost:8000/api/posts/", {
      method: "POST",
      body: formData,
    });

    router.push("/posts");
  };

  return (
    <div>
      <h1>➕ Create Post</h1>
      <PostForm onSubmit={handleCreate} />
    </div>
  );
}