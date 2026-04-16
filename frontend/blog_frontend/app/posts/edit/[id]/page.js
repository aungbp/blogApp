"use client";

import { useParams } from "next/navigation";

export default function EditPage() {
  const { id } = useParams();

  return <h1>Edit Post {id}</h1>;
}