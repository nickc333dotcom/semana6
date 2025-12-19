import useFetch from "./useFetch";

// Hook para cargar el detalle de un post
export default function usePostDetail(id) {
  return useFetch(`/posts/${id}`);
}
