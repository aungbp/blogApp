"use client";

import Image from "next/image";
import styles from "./PostCard.module.css";

export default function PostCard({ post, onEdit, onDelete }) {
  const imageUrl =
    post.post_image && post.post_image !== ""
      ? post.post_image.startsWith("http")
        ? post.post_image
        : `http://localhost:8000${post.post_image}`
      : null;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{post.post_title}</h2>
      <p className={styles.description}>{post.post_description}</p>

      {imageUrl && (
        <Image
          src={imageUrl}
          alt={post.post_title}
          width={300}
          height={200}
          unoptimized
        />
      )}

      <div className={styles.actions}>
        {onEdit && (
          <button onClick={() => onEdit(post)} className={styles.editBtn}>
            ✏️ Edit
          </button>
        )}

        {onDelete && (
          <button onClick={() => onDelete(post)} className={styles.deleteBtn}>
            🗑️ Delete
          </button>
        )}
      </div>
    </div>
  );
}