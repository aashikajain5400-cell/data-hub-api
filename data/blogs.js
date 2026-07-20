// ============================================================
// In-memory "database" for the Blog resource (Phase 2)
// Isolated here so controllers don't touch raw state directly.
// ============================================================

let blogs = [
  {
    id: 1,
    title: "Welcome to The Data Hub",
    author: "Aashika",
    content: "This is the first seeded blog post for testing CRUD ops.",
    createdAt: new Date().toISOString(),
  },
];

let nextId = 2;

module.exports = {
  getAll: () => blogs,
  getById: (id) => blogs.find((b) => b.id === id),
  create: ({ title, author, content }) => {
    const newBlog = {
      id: nextId++,
      title,
      author: author || "Anonymous",
      content,
      createdAt: new Date().toISOString(),
    };
    blogs.push(newBlog);
    return newBlog;
  },
  update: (id, updates) => {
    const blog = blogs.find((b) => b.id === id);
    if (!blog) return null;
    Object.assign(blog, updates, { updatedAt: new Date().toISOString() });
    return blog;
  },
  remove: (id) => {
    const existing = blogs.find((b) => b.id === id);
    if (!existing) return false;
    blogs = blogs.filter((b) => b.id !== id);
    return true;
  },
};
