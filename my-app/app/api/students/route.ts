// app/api/students/route.ts

const students = [
  {
    id: 1,
    name: "Prince",
    marks: 100,
    isPresent: false,
  },
  {
    id: 2,
    name: "Puvi",
    marks: 90,
    isPresent: true,
  },
  {
    id: 3,
    name: "Raghu",
    marks: 80,
    isPresent: true,
  },
];

export async function GET() {
  console.log("GET request");

  return Response.json({
    status: "success",
    students,
  });
}

export async function POST(request: Request) {
  console.log("POST request");
  const data = await request.json();
  const existingStudent = students.find((student) => student.id === data.id);
  if (existingStudent) {
    return Response.json({
      status: "User id already exists",
      students,
    });
  }
  students.push(data);
  return Response.json({
    status: "New user added successfully",
    students,
  });
}

export async function PUT(request: Request) {
  const data = await request.json();

  const index = students.findIndex(
    (student) => student.id === data.id
  );

  if (index === -1) {
    return Response.json({
      status: "User not found",
    });
  }

  students[index] = {
    id: data.id,
    name: data.name,
    marks: data.marks,
    isPresent: data.isPresent,
  };

  return Response.json({
    status: "User updated successfully",
    students,
  });
}

export async function PATCH(request: Request) {
  const data = await request.json();

  const index = students.findIndex(
    (student) => student.id === data.id
  );

  if (index === -1) {
    return Response.json({
      status: "User not found",
    });
  }

  students[index] = {
    ...students[index],
    ...data,
  };

  return Response.json({
    status: "User partially updated",
    student: students[index],
  });
}

export async function DELETE(request: Request) {
  console.log("DELETE request");
  const data = await request.json();
  const index = students.findIndex((student) => student.id === data.id);
  if (index !== -1) {
    students.splice(index, 1);
    return Response.json({
      status: "User deleted successfully",
      students,
    });
  } else {
    return Response.json({
      status: "User not found",
      students,
    });
  }
}