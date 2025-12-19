import useFetch from "./useFetch";

// Hook específico para cargar los posts
export default function usePosts() {
  return useFetch("/posts");
}
