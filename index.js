
// Part 1: Core Modules (1.5 Grades)

// 1-- Use a readable stream to read a file in chunks and log each chunk
/*
const fs = require("fs");

const readStream = fs.createReadStream("./big.txt");

readStream.on("data", (chunk) => {
  console.log(chunk.toString());
});
*/

// ---------------------------------------

// 2-- Use readable and writable streams to copy content from one file to another
/*
const fs = require("fs");

const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

console.log("File copied using streams");
*/

// -----------------------------------

// 3-- Create a pipeline that reads a file, compresses it, and writes it to another file
/*
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

pipeline(
  fs.createReadStream("./data.txt"),
  zlib.createGzip(),
  fs.createWriteStream("./data.txt.gz"),
  (err) => {
    if (err) {
      console.error("Pipeline failed", err);
    } else {
      console.log("File compressed successfully");
    }
  }
);
*/

// Part 2: Simple CRUD Operations Using HTTP (5.5 Grades)

/*
const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Read users from file
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  // Add User
  // POST /user
  if (method === "POST" && url === "/user") {
    let body = "";

    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newUser = JSON.parse(body);

      const emailExists = users.some(u => u.email === newUser.email);
      if (emailExists) {
        res.end(JSON.stringify({ message: "Email already exists." }));
        return;
      }

      newUser.id = users.length + 1;
      users.push(newUser);

      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end(JSON.stringify({ message: "User added successfully." }));
    });
  }

  // Update User
  // PATCH /user/:id
  else if (method === "PATCH" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    let body = "";

    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);
      const user = users.find(u => u.id === id);

      if (!user) {
        res.end(JSON.stringify({ message: "User ID not found." }));
        return;
      }

      Object.assign(user, data);
      fs.writeFileSync("users.json", JSON.stringify(users));

      res.end(JSON.stringify({ message: "User updated successfully." }));
    });
  }

  // Delete User
  // DELETE /user/:id
  else if (method === "DELETE" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      res.end(JSON.stringify({ message: "User ID not found." }));
      return;
    }

    users.splice(index, 1);
    fs.writeFileSync("users.json", JSON.stringify(users));

    res.end(JSON.stringify({ message: "User deleted successfully." }));
  }

  // Get All Users
  // GET /user
  else if (method === "GET" && url === "/user") {
    res.end(JSON.stringify(users));
  }

  // Get User By ID
  // GET /user/:id
  else if (method === "GET" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    const user = users.find(u => u.id === id);

    if (!user) {
      res.end(JSON.stringify({ message: "User not found." }));
      return;
    }

    res.end(JSON.stringify(user));
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
*/

// Part 3: Node Internals (3 Grades)

/*
1-- Node.js Event Loop:
هو المسئول عن تنفيذ العمليات غير المتزامنة وتنظيم تنفيذ الكول باك بعد انتهاء العمليات.

2-- Libuv:
مكتبة بتتعامل مع الـ async operations زي الملفات والـ networking وبتدير الـ thread pool.

3-- How Node.js Handles Async:
العمليات الثقيلة تروح لـ libuv أو OS وبعد ما تخلص يرجع الكول باك للـ event loop.

4-- Call Stack vs Event Queue vs Event Loop:
- Call Stack: تنفيذ الكود العادي
- Event Queue: انتظار الكول باك
- Event Loop: ينقل الكول باك للـ stack

5-- Thread Pool:
بيتعامل مع عمليات زي fs و crypto
وتقدر تغير حجمه بـ:
process.env.UV_THREADPOOL_SIZE = 4

6-- Blocking vs Non-Blocking:
- Blocking: يوقف التنفيذ
- Non-Blocking: يكمل تنفيذ والباقي يشتغل async
*/
