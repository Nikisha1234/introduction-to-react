import { Link } from "react-router-dom";
export default function BlogPage() {
  const id = crypto.randomUUID();
  return (
    <main>
      <h1>Blog Page</h1>
      <Link to={`/blogs/${id}`}>
        <button>Go to Blog Detail</button>
      </Link>
    </main>
  );
}
