export async function getPosts() {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/posts/");

    if (!res.ok) {
      throw new Error("API error");
    }

    return await res.json();
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return [];
  }
}