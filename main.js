// /////////   Assignment 4   ////////

// const path = require("node:path");
// const fs = require("node:fs");
// const http = require("node:http");
// const usersFile = path.resolve("./users.json");
// const { randomUUID } = require("node:crypto");
// const express = require("express");
// const app = express();
// const port = 3000;
// let users = [];
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const loadUsersFromFile = (callback) => {
//   if (!fs.existsSync(usersFile)) {
//     return callback();
//   }
//   const readStream = fs.createReadStream(usersFile, { encoding: "utf8" });
//   let data = "";
//   readStream.on("data", (chunk) => {
//     data += chunk;
//   });
//   readStream.on("end", () => {
//     try {
//       users = JSON.parse(data);
//     } catch (err) {
//       console.error(err);
//       users = [];
//     }
//     callback();
//   });
//   readStream.on("error", (err) => {
//     console.error(err);
//     callback();
//   });
// };
// const saveUsersToFile = (callback) => {
//   const writeStream = fs.createWriteStream(usersFile, { encoding: "utf8" });
//   writeStream.write(JSON.stringify(users, null, 2), (err) => {
//     if (err) console.error(err);
//     if (callback) callback();
//   });
//   writeStream.end();
// };
// app.get("/users", (req, res) => res.json({ users }));
// app.post("/signup", (req, res, next) => {
//   const { userName, email, password, age } = req.body;
//   if (!userName || !email || !password || !age) {
//     return res.status(400).json({ message: "All fields required" });
//   }
//   console.log({ userName, email, password, age });
//   const checkUserExist = users.find((user) => {
//     return user.email === email;
//   });
//   if (checkUserExist) {
//     return res.status(409).json({ message: "email is already exist" });
//   }
//   const newUser = { id: randomUUID(), userName, email, password, age };
//   users.push(newUser);
//   saveUsersToFile(() => {
//     res
//       .status(201)
//       .json({ message: "User created successfully", user: newUser });
//   });
// });
// app.post("/login", (req, res, next) => {
//   const { email, password } = req.body;
//   console.log({ email, password });
//   const checkUserExist = users.find((user) => {
//     return user.email === email && user.password === password;
//   });
//   if (!checkUserExist) {
//     return res.status(404).json({ message: "invalid login data" });
//   }
//   return res
//     .status(200)
//     .json({ message: "Login successful", user: checkUserExist });
// });
// app.get("/user/:userId", (req, res) => {
//   const { userId } = req.params;
//   const user = users.find((u) => u.id === userId);
//   if (!user) return res.status(404).json({ message: "Invalid account" });
//   res.json({ message: "Done", user });
// });
// app.put("/update", (req, res) => {
//   const userIndex = users.findIndex((u) => u.id === req.params.userId);
//   if (userIndex === -1)
//     return res.status(404).json({ message: "Invalid account" });
//   users[userIndex] = { ...users[userIndex], ...req.body };

//   saveUsersToFile(() => {
//     res.json({ message: "User updated successfully", user: users[userIndex] });
//   });
// });
// app.get("/users/filter", (req, res) => {
//   const minAge = Number(req.query.minAge);
//   if (isNaN(minAge))
//     return res.status(400).json({ message: "enter a min age" });
//   const filteredUsers = users.filter((u) => u.age >= minAge);
//   res.json({ message: "Filtered users", users: filteredUsers });
// });
// app.delete("/user/:userId", (req, res) => {
//   const { userId } = req.params;
//   const userIndex = users.findIndex((u) => u.id === userId);
//   if (userIndex === -1) {
//     return res.status(404).json({ message: "invalid account" });
//   }
//   const deletedUser = users.splice(userIndex, 1)[0];
//   saveUsersToFile(() => {
//     res.json({ message: "User deleted successfully", user: deletedUser });
//   });
// });
// app.all("{/*dummy}", (req, res, next) => {
//   return res.status(404).json({ message: "invalid routing" });
// });
// loadUsersFromFile(() => {
//   app.listen(port, () => console.log(`Server running on port ${port}`));
// });
