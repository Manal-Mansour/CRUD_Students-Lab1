const express = require("express");

const app = express();
app.use(express.static("views"));
app.use(express.json());

let courses = [
  { id: 1, title: "Java" },
  { id: 2, title: "CSS" },
  { id: 3, title: "Node" },
];

app.get("/", (req, res) => {
  res.json({ MSG: "Welcome screen" });
});

//get all courses
app.get("/api/courses", (req, res) => {
  console.log(courses);
  res.json(courses);
});

//get specific course from param
app.get("/api/course/:id", (req, res) => {
  const courseId = +req.params.id;
  const selectedFromCourses = courses.find((course) => course.id === courseId);
  if (!selectedFromCourses) {
    return res.status(400).json({ msg: "Not Course with this iD" });
  }
  res.json(selectedFromCourses);
});

//add new course from body
app.post("/api/courses", (req, res) => {
  courses.push({ id: courses.length + 1, title: req.body.title });
  res.json(courses);
});
//update
app.patch("/api/course/:id", (req, res) => {
  let courseId = +req.params.id;
  let foundedCourse = courses.find((course) => courseId === course.id);
  if (!foundedCourse) {
    return res.status(500).json({ MSG: "You cant update Not found" });
  }
  foundedCourse = { ...foundedCourse, ...req.body };
  res.json(foundedCourse);
});

//delete

app.delete("/api/course/:id", (req, res) => {
  let courseId = +req.params.id;
  courses = courses.filter((course) => {
    return course.id !== courseId;
  });

  res.status(200).json({ Suc: "sucess" });
});

app.listen(3001, () => {
  console.log("The server is running at port 3001");
});
