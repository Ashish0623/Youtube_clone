"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useUser } from "@/context/UserContext";
import axiosInstance from "@/lib/axiosinstance";
import { formatDistanceToNow } from "date-fns";

interface Comment {
  _id: string;
  commentbody: string;
  usercommented: string;
  userid: string;
  videoid: string;
  createdAt: string;
}

interface CommentsProps {
  videoId: string;
}

export default function Comments({ videoId }: CommentsProps) {
  const { user } = useUser();

  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // FETCH COMMENTS
  const fetchComments = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(`/api/comment/${videoId}`);

      setComments(response.data.result || []);
    } catch (error) {
      console.error("Fetch Comments Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (videoId) {
      fetchComments();
    }
  }, [videoId]);

  // ADD COMMENT
  const handleSubmit = async () => {
    if (!newComment.trim() || !user?._id) return;

    try {
      setSubmitting(true);

      const payload = {
        commentbody: newComment.trim(),
        usercommented: user.name,
        userid: user._id,
        videoid: videoId,
      };

      const response = await axiosInstance.post("/api/comment/add", payload);

      setComments((prev) => [response.data.result, ...prev]);

      setNewComment("");
    } catch (error) {
      console.error("Add Comment Error:", error);
      alert("Unable to add comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // UPDATE COMMENT
  const handleUpdate = async (id: string) => {
    if (!editText.trim() || !user?._id) return;

    try {
      const response = await axiosInstance.put(`/api/comment/update/${id}`, {
        commentbody: editText.trim(),
        userid: user._id,
      });

      setComments((prev) =>
        prev.map((comment) =>
          comment._id === id ? response.data.result : comment,
        ),
      );

      setEditingId(null);
      setEditText("");
    } catch (error) {
      console.error("Update Comment Error:", error);
      alert("Unable to update comment.");
    }
  };

  // DELETE COMMENT
  const handleDelete = async (id: string) => {
    if (!user?._id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this comment?",
    );

    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(`/api/comment/delete/${id}`, {
        data: {
          userid: user._id,
        },
      });

      setComments((prev) => prev.filter((comment) => comment._id !== id));
    } catch (error) {
      console.error("Delete Comment Error:", error);
      alert("Unable to delete comment.");
    }
  };

  // COMMENT TIME
  const getTime = (date: string) => {
    if (!date) return "Recently";

    return formatDistanceToNow(new Date(date), {
      addSuffix: true,
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">{comments.length} Comments</h2>

      {/* ADD COMMENT */}
      {user?._id ? (
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback>
              {user.name?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <Textarea
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-20 resize-none"
            />

            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                onClick={() => setNewComment("")}
                disabled={!newComment.trim() || submitting}
              >
                Cancel
              </Button>

              <Button
                onClick={handleSubmit}
                disabled={!newComment.trim() || submitting}
              >
                {submitting ? "Posting..." : "Comment"}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-500">Please login to add a comment.</p>
      )}

      {/* COMMENTS LIST */}
      <div className="space-y-5">
        {loading ? (
          <p className="text-sm text-gray-500">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-gray-500">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="flex gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback>
                  {comment.usercommented?.[0]?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-sm font-semibold">
                    {comment.usercommented}
                  </span>

                  <span className="text-xs text-gray-500">
                    {getTime(comment.createdAt)}
                  </span>
                </div>

                {editingId === comment._id ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleUpdate(comment._id)}
                        disabled={!editText.trim()}
                      >
                        Save
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setEditingId(null);
                          setEditText("");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="break-words text-sm">{comment.commentbody}</p>

                    {user?._id === comment.userid && (
                      <div className="mt-2 flex gap-3 text-xs text-gray-500">
                        <button
                          onClick={() => {
                            setEditingId(comment._id);
                            setEditText(comment.commentbody);
                          }}
                          className="hover:text-blue-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(comment._id)}
                          className="hover:text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
