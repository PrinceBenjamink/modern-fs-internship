import { GET, POST } from "@/app/api/students/route";
import { revalidatePath } from "next/cache";
type Student = {
  id: number;
  name: string;
  marks: number;
  isPresent: boolean;
};

export default async function UserPage() {
  const response = await GET();
  const data = await response.json();

  const students: Student[] = data.students;

  async function handleSubmit(formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const marks = Number(formData.get("marks"));
    const isPresent = formData.get("isPresent") === "on";

    const newStudent: Student = {
      id: students.length + 1,
      name,
      marks,
      isPresent,
    };

    await POST(
      new Request("http://localhost:3000/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newStudent),
      })
    );
    revalidatePath("/user");
  }

  return (
    <>
      <h1>User Form</h1>

      <form action={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />

        <br />

        <label htmlFor="marks">Marks:</label>
        <input type="number" id="marks" name="marks" required />

        <br />

        <label htmlFor="isPresent">Is Present:</label>
        <input type="checkbox" id="isPresent" name="isPresent" />

        <br />

        <button type="submit">Add User</button>
      </form>

      <h1>Users:</h1>

      {students.map((student) => (
        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Marks: {student.marks}</p>
          <p>Is Present: {student.isPresent ? "Yes" : "No"}</p>
          <hr />
        </div>
      ))}
    </>
  );
}