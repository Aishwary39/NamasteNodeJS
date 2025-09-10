const express = require("express");

const app = express();

app.use("/hello", (req, res) => {
  res.send("Server sending the response for hello");
});
// app.use((req, res) => {
//   res.send("Server sending the response");
// });
app.listen(4000, () => {
  console.log("Server starts listening at port 4000");
});
