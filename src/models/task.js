const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, default: "" },
    tags: { type: [String], default: [] },
    priorityLevel: { type: Number, default: 0 },
    isDone: { type: Boolean, default: false},
})

const mongooseModel = mongoose.model("Task", taskSchema)
module.exports = mongooseModel