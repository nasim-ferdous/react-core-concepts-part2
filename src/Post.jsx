export default function Post({ post }) {
  const { title, body } = post;
  return (
    <div className="users">
      <h2>Title:{title}</h2>
      <p>Body :{body}</p>
    </div>
  );
}
