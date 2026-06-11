export default async function UserName(props:any) {
    const user = await props.params;
  return (
    <div>
      <h1>Username: {user.username}</h1>
    </div>
  );
}