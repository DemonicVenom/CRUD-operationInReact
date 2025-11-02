import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com" 
});


const getPost = () => {
  return api.get("/posts");
};

// delete method
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

// Post method
export const postData = (post) => {
  return api.post("/posts", post);
};
// Post method
export const updateData = (update) => {
  return api.update("/update", update);
};

export default getPost;
