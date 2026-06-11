const feedbacks = [
    {
        "id": 1,
        "message": "Everything is fine",
    },
    {
        "id": 2,
        "message": "I didn't understand api routes",
    },
    {
        "id": 3,
        "message": "I like this course",
    }
]

export async function GET() {
  console.log("GET request");
    return Response.json({
    status: "success",
    feedbacks,
  });
}


export async function POST(request: Request) {
  console.log("POST request");
  const data = await request.json();
  if(data === ""){
  return Response.json({
    status: "Enter your Feedback",
    feedbacks,
  });   
  }
//   console.log(data);
  const newFeedback = {
    id: feedbacks.length + 1,
    message: data,
  }
  feedbacks.push(newFeedback);
//   console.log(feedbacks);
  return Response.json({
    status: "New feedback added successfully",
    feedbacks,
  });
}

export async function DELETE(request: Request) {
    console.log("DELETE request");
    const id = await request.json();
    const index = feedbacks.findIndex(
        (feedback) => feedback.id === id
    );
    feedbacks.splice(index, 1);
    return Response.json({
        status: "Feedback deleted successfully",
        feedbacks,
    });
}

