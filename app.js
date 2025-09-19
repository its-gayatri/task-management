const mongoose= require('mongoose');
const bodyParser= require('body-parser');
const express= require('express');
const MyTask= require('./models/mytasks');
const port= 5000;
const app= express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended:true}));
mongoose.connect('mongodb://127.0.0.1:27017/TaskManagementDB');


app.get('/', async(req,res)=>{

    const mytasks= await MyTask.find();
    res.render('index',{mytasks});
})

app.get('/NewTask.ejs', (req,res)=>{
    res.render('calender');
})


app.get('/calender.ejs', (req,res)=>{
    res.render('calender');
})

app.post(`/add-task`, async(req,res)=>{
    const{title, description, priority, due_date, assignee, tags, attachments}= req.body;
    const NewTasks= new MyTask({title, description, priority, due_date, assignee, tags, attachments});
    await NewTasks.save();
    
    res.redirect('/NewTask.ejs');
})

app.listen(port,()=>{console.log(`Server running on port no.:  ${port}`);});