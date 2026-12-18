import Comment from "../Modals/comment.js";

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { commentbody, usercommented, userid, videoid } = req.body;

    if (!commentbody?.trim() || !usercommented || !userid || !videoid) {
      return res.status(400).json({
        message: "All comment details are required.",
      });
    }

    const newComment = await Comment.create({
      commentbody: commentbody.trim(),
      usercommented,
      userid,
      videoid,
    });

    return res.status(201).json({
      message: "Comment added successfully.",
      result: newComment,
    });
  } catch (error) {
    console.error("Add Comment Error:", error);

    return res.status(500).json({
      message: "Unable to add comment.",
      error: error.message,
    });
  }
};

// GET COMMENTS BY VIDEO ID
export const getComments = async (req, res) => {
  try {
    const { videoId } = req.params;

    const comments = await Comment.find({
      videoid: videoId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Comments fetched successfully.",
      result: comments,
    });
  } catch (error) {
    console.error("Get Comments Error:", error);

    return res.status(500).json({
      message: "Unable to fetch comments.",
      error: error.message,
    });
  }
};

// UPDATE COMMENT
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { commentbody, userid } = req.body;

    if (!commentbody?.trim() || !userid) {
      return res.status(400).json({
        message: "Comment text and user ID are required.",
      });
    }

    const updatedComment = await Comment.findOneAndUpdate(
      {
        _id: commentId,
        userid,
      },
      {
        commentbody: commentbody.trim(),
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedComment) {
      return res.status(404).json({
        message: "Comment not found or you are not authorized.",
      });
    }

    return res.status(200).json({
      message: "Comment updated successfully.",
      result: updatedComment,
    });
  } catch (error) {
    console.error("Update Comment Error:", error);

    return res.status(500).json({
      message: "Unable to update comment.",
      error: error.message,
    });
  }
};

// DELETE COMMENT
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userid } = req.body;

    if (!userid) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const deletedComment = await Comment.findOneAndDelete({
      _id: commentId,
      userid,
    });

    if (!deletedComment) {
      return res.status(404).json({
        message: "Comment not found or you are not authorized.",
      });
    }

    return res.status(200).json({
      message: "Comment deleted successfully.",
      result: deletedComment,
    });
  } catch (error) {
    console.error("Delete Comment Error:", error);

    return res.status(500).json({
      message: "Unable to delete comment.",
      error: error.message,
    });
  }
};
