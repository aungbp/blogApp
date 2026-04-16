import Image from "next/image";

export default function PostCard({ post }) {
  const imageUrl =
    post.post_image && post.post_image !== ""
      ? post.post_image.startsWith("http")
        ? post.post_image
        : `http://localhost:8000${post.post_image}`
      : null;

  return (
    <div>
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
    </div>
  );
}