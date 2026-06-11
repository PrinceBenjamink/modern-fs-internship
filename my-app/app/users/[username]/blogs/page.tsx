import Link from "next/link";
export default async function Blogs(props:any) {
    const user = await props.params;
    return (
        <>
        <h1>blogs</h1>
        <ul>
            <li><Link href={`/users/${user.username}/blogs/101`}>first-blog</Link></li>
            <li><Link href={`/users/${user.username}/blogs/102`}>second-blog</Link></li>
            <li><Link href={`/users/${user.username}/blogs/103`}>third-blog</Link></li>
        </ul>
        </>
    )
}





/*
if(user.username === 'prince'){
        id = '101';
    }else if(user.username === 'puvi'){
        id = '102';
    }else if(user.username === 'raghu'){
        id = '103';
    }

    */