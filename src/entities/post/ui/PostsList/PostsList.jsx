export const PostsList = ({ posts }) => {
    return (
        <div>
            {posts.map((post) => (
                <article key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </article>
            ))}
        </div>
    );
};
