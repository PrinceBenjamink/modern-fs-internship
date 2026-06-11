// show correct blog based on blogid
export default async function Blog(props:any) {
    const user = await props.params;
    const blogs = [
        {
            id: '101',
            title: 'first-blog',
            content: 'This is the first blog content'
        },
        {
            id: '102',
            title: 'second-blog',
            content: 'This is the second blog content'
        },
        {
            id: '103',
            title: 'third-blog',
            content: 'This is the third blog content'
        }
    ]
    return (
        <div>
            <h3>Blog ID: {user.blogid}</h3>
            <h3>Blog Title: {blogs.find(blog => blog.id === user.blogid)?.title}</h3>
            <p>Blog Content: {blogs.find(blog => blog.id === user.blogid)?.content}</p>
        </div>
    );
}