// --- REQUIRES AND VARIABLES -----------------------------------------------------------------

require('dotenv').config()

const express = require('express')
const cors = require('cors')

// Import the database connecting logic
const { connectDB } = require('./config/database')

// Import the routes
const taskRoutes = require('./routes/tasks')

// Define the port dynamically
const PORT = process.env.PORT || 3000

// Initialize Express
const app = express()


// --- MIDDLEWARES -----------------------------------------------------------------------------

// Middleware: for express to handle JSON
app.use(express.json())

// Middleware: Allow for CORS
app.use(cors())


// --- ROUTES ----------------------------------------------------------------------------------

// Root path catch
app.get('/', (req, res) => {
    res.json({message: 'Task API is running.'})
})

// API
app.use('/tasks', taskRoutes)


// --- SERVER START FUNCTION -------------------------------------------------------------------

async function startServer() {
    try {
        // Call the connection function from the module 'database.js'
        await connectDB()

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (error) {
        console.log("Failed to connect.", error)
        process.exit()
    }
}

startServer()

