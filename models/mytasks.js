const mongoose = require('mongoose');

const taskSchema = mongoose.Schema({
    title:String,
    description:String,
    priority:String,
    due_date:Date,
    assignee:String,
    tags:String,
    attachments:String,
})

module.exports = mongoose.model('MyTasks',taskSchema)