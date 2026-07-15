const express = require("express")
const Task = require("../models/task")

const router = express.Router()


// --- GET ROUTES ---------------------------------------------------------------

router.get('/', async (req, res) => {
    try {
        const allTasks = await Task.find()
        res.status(200).json(allTasks)
    } catch (error) {
        res.status(500).json({ message: "Server error retrieving tasks" })
    }
})

router.get('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
        if (!task) {
            return res.status(404).json({ message: "Task not found." })
        }
        res.status(200).json(task)
    } catch (error) {
        res.status(500).json({ message: "Server error retrieving task" })
    }
})


// --- POST ROUTES ---------------------------------------------------------------

router.post('/', async (req, res) => {
    try {
        const newTask = await Task.create(req.body)
        res.status(201).json(newTask)
    } catch (error) {
        res.status(400).json({ message: "Failed to process task", error: error.message })
    }
})


// --- PATCH ROUTES ---------------------------------------------------------------

router.patch('/:id', async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
                    req.params.id, 
                    req.body, 
                    { returnDocument: 'after', runValidators: true }
                )

        res.status(200).json(updatedTask)
    } catch (error) {
        res.status(400).json({ message: "Update failed", error: error.message })
    }
})


// --- DELETE ROUTES -------------------------------------------------------------

router.delete('/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id)
        if (!task) {
            return res.status(404).json({message: "Task not found."})
        }
        res.status(200).json({message: "Successfully deleted task."})
    } catch (error) {
        res.status(500).json({ message: "Failed to delete task" })
    }
})


module.exports = router