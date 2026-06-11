import Link from "next/link";
function Home(){
  return (
      <>
          <button type="button"><Link href="/users">Users</Link></button>
      </>
  )
}
export default Home;