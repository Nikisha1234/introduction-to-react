import { useParams } from "react-router-dom";
export default function BlogDetailPage() {
  const params = useParams();
  console.log(params);
  return (
    <article>
      <h1>Blog Detail Page</h1>
      <p>Blog Id:{params.id}</p>
    </article>
  );
}
