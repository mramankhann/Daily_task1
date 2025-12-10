const express = require("express")
const app = express()
const dotenv = require("dotenv")
dotenv.config()
const connectDB = require("./config/db")
connectDB()
const authRoutes = require("./routes/authRoutes")

app.use(express.json())
app.use("/api/auth", authRoutes)

app.get('/', (req, res) => {
    res.send("Welcome to our API")
})


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})