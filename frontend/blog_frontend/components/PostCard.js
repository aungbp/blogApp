import Image from "next/image";

export default function PostCard({ post, onEdit, onDelete }) {
  const imageUrl =
    post.post_image && post.post_image !== ""
      ? post.post_image.startsWith("http")
        ? post.post_image
        : `http://localhost:8000${post.post_image}`
      : null;

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h2>{post.post_title}</h2>
      <p>{post.post_description}</p>

      {imageUrl && (
        <Image
          src={imageUrl}
          alt={post.post_title}
          width={300}
          height={200}
          unoptimized
        />
      )}

      {/* ✅ Buttons */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => onEdit(post)}>Edit</button>
        <button
          onClick={() => onDelete(post)}
          style={{ marginLeft: "10px", color: "red" }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}