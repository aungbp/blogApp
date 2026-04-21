export async function getPosts(){
  try{
    const res=await fetch('http://127.0.0.1:8000/api/posts/')
    if (!res.ok){
      throw new Error("API error")
    }
    return res.json()
  }
  catch(error){
    console.log("Fetch error:",error)
    return []
  }
}


export async function deletePost(id) {
  try {
    const res = await fetch(`http://localhost:8000/api/posts/${id}/`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to delete post");
    }

    return true;
  } catch (error) {
    console.error("DELETE ERROR:", error);
    return false;
  }
}