const express = require("express")
const cors = require("cors")
const path = require("path")

const connectDB = require("./db")

const app = express()

app.use(cors())
app.use(express.json())

// connect database
connectDB()

// serve frontend
app.use(express.static(path.join(__dirname, "../frontend")))

// routes
app.use("/api/auth", require("./routes/auth"))
app.use("/api/users", require("./routes/users"))
app.use("/api/problems", require("./routes/problems"))

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
})