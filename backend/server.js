// // const express = require("express");
// // const fs = require("fs");
// // const cors = require("cors");
// // const app = express();
// // const PORT = 5000;
// // app.use(cors());
// // app.use(express.json());

// // const FILE_NAME = "examplefile.txt";

// // // Write/Create file
// // app.post("/write", (req, res) => {
// //   const { content } = req.body;

// //   fs.writeFile(FILE_NAME, content, (err) => {
// //     if (err) {
// //       return res.status(500).json({ message: "Error writing file" });
// //     }
// //     res.json({ message: "File written successfully" });
// //   });
// // });

// // // Read file
// // app.get("/read", (req, res) => {
// //   fs.readFile(FILE_NAME, "utf8", (err, data) => {
// //     if (err) {
// //       return res.status(500).json({ message: "Error reading file" });
// //     }
// //     res.json({ content: data });
// //   });
// // });

// // app.listen(PORT, () => {
// //   console.log(`Server running on http://localhost:${PORT}`);
// // });
// // server.js
// const express = require("express");
// const os = require("os");
// const cors = require("cors");
// const app = express();
// app.use(cors());
// app.use(express.json());
// // User info
// app.get("/userinfo", (req, res) => {
//   res.json({ userInfo: os.userInfo() });
// });

// // Hostname
// app.get("/hostname", (req, res) => {
//   res.json({ hostname: os.hostname() });
// });

// // Total memory
// app.get("/total-memory", (req, res) => {
//   res.json({ totalMemory: os.totalmem() });
// });

// // Free memory
// app.get("/free-memory", (req, res) => {
//   res.json({ freeMemory: os.freemem() });
// });

// // User Info (duplicate endpoint if you want a separate one)
// app.get("/user-info", (req, res) => {
//   res.json({ userInfo: os.userInfo() });
// });

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });

// const express = require("express");
// const app = express();
// const port = 3000;

// app.use(express.json());   // middleware to read JSON body

// const students = [
//   {
//     id: 1,
//     name: "DEEPAK",
//     class: "10th"
//   },
//   {
//     id: 2,
//     name: "RISHABH",
//     class: "10th"
//   }
// ];

// app.get("/students", (req, res) => {
//   res.json(students);
// });

// app.get("/students/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const student = students.find((s) => s.id === id);

//   if (student) {
//     res.json(student);
//   } else {
//     res.status(404).json({ message: "Student not found" });
//   }
// });

// // Adding data
// app.post("/students", (req, res) => {
//   const { id, name, class: classs } = req.body;


//   if (!id || !name || !classs) {
//     return res.status(400).json({ message: "All fields are required" });
//   }
//   const newStudent = { id, name, class: classs };
//   students.push(newStudent);
//   res.status(201).json(newStudent);
// });

// app.listen(port, () => {
//   console.log(`Server running on http://localhost:${port}`);
// });

