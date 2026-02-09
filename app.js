const express = require("express");
const router = require("./routers/api");

const app = express();
const port = 3000;

// Use the express.json() middleware
app.use(express.json());

app.use("/", router);

app.use((err, req, res, next) => {
  const errCode = err.statusCode | 500;
  res.status(errCode).json({
    statusCode: errCode,
    error: "Internal Server Error",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port);
