import { useCallback, useEffect, useState } from "react";
import { http } from "../api";

export const usePostInteractions = (initialPost) => {
  const [likes, setLikes] = useState(initialPost?.likes || 0);
  const [comments, setComments] = useState(initialPost?.comments || []);

  useEffect(() => {
    if (initialPost) {
      setLikes(initialPost.likes || 0);
      setComments(initialPost.comments || []);
    }
  }, [initialPost]);
  const handleLikeButton = useCallback(async (postId) => {
    try {
      await http.post(`blog-posts/${postId}/like`);
      setLikes((prevLikes) => prevLikes + 1);
    } catch (error) {
      console.log(error, "erro ao dar like");
    }
  }, []);

  const handleNewComment = useCallback((newComment) => {
    setComments((prevComments) => [newComment, ...prevComments]);
  }, []);

  const handleDeleteComment = useCallback(async (commentId) => {
    const isConfirmed = confirm("Tem certeza que deseja excluir?");
    if (isConfirmed) {
      try {
        await http.delete(`comments/${commentId}`);
        setComments((prevComments) =>
          prevComments.filter((comment) => comment.id !== commentId)
        );
      } catch (error) {
        console.log(error, "erro ao deletar comentário");
      }
    }
  }, []);
  const updateComments = useCallback((newComments) => {
    setComments(newComments);
  }, []);

  const updateLikes = useCallback((newLikes) => {
    setLikes(newLikes);
  }, []);
  return {
    likes,
    comments,
    handleLikeButton,
    handleNewComment,
    handleDeleteComment,
    updateComments,
    updateLikes,
  };
};
