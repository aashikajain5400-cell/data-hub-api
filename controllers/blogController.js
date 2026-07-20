// ============================================================
// Blog Controller
// Route handlers for the Blog resource (Phases 1 & 2).
// ============================================================

const blogsStore = require("../data/blogs");

exports.getAllBlogs = (req, res) => {
  const blogs = blogsStore.getAll();
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
};

exports.getBlogById = (req, res) => {
  const blog = blogsStore.getById(Number(req.params.id));
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog not found" });
  }
  res.status(200).json({ success: true, data: blog });
};

exports.createBlog = (req, res) => {
  const { title, author, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: "title and content are required fields",
    });
  }

  const newBlog = blogsStore.create({ title, author, content });
  res.status(201).json({
    success: true,
    message: "Blog created successfully",
    data: newBlog,
  });
};

exports.updateBlog = (req, res) => {
  const id = Number(req.params.id);
  const { title, author, content } = req.body;

  const updated = blogsStore.update(id, {
    ...(title !== undefined && { title }),
    ...(author !== undefined && { author }),
    ...(content !== undefined && { content }),
  });

  if (!updated) {
    return res.status(404).json({ success: false, message: "Blog not found" });
  }

  res.status(200).json({
    success: true,
    message: "Blog updated successfully",
    data: updated,
  });
};

exports.deleteBlog = (req, res) => {
  const id = Number(req.params.id);
  const wasDeleted = blogsStore.remove(id);

  if (!wasDeleted) {
    return res.status(404).json({ success: false, message: "Blog not found" });
  }

  res.status(200).json({
    success: true,
    message: `Blog ${id} deleted successfully`,
  });
};
