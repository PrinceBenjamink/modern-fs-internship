import Link from "next/link";

export default async function User(){
    return (
        <>
        <h1>Users</h1>
        <ul>
            <li><Link href="/users/prince/blogs">prince</Link></li>
            <li><Link href="/users/puvi/blogs">puvi</Link></li>
            <li><Link href="/users/raghu/blogs">raghu</Link></li>
        </ul>
        </>
    )
}