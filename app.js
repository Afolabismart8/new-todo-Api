require("dotenv").config();
const express = require("express") ;
const app = express();
const cors = require('cors'); //cors
app.use (express.json()); // for data in/out
app.use (cors('*'));

const PORT = process.env.PORT  || 6000;
app.listen(PORT, () => console.log (`API alive on ${PORT}`));

app.get('/', (req, res) => {
    res.send('API is Ready !!!')
});

let todos = [
    {id:1, task:'Finish Week 4 slide', completed:"False"},
    {id:2, task:'Deploy API', completed:"False"}
]
//GET ALL TODOS
app.get ('/todos', (req, res) => {
 res.status(200).json(todos)
});

//CREAT A todos
app.post('/todos', (req,res) => {
    const {task} = req.body ;
    if (!task) return res.status(400).json({error: 'Task required'});
    const newTodo = { id: todos.length+1 , task , completed: 'False'};
    todos.push(newTodo);
    res.status(201).json(newTodo);
}); 

//GET ONE todos
app.get ('/todos/:id', (req,res) => {
    const id = parseInt (req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) return res.status(404).json ({error : 'Not found'});
    res.status(203).json(todo);
});

//PATH REPLACE JUST ONE ID
app.patch ('/todos/:id', (req,res) => {
    const id = parseInt (req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) return res.status(404).json ({error : 'Not found'});
    Object.assign(todo, req.body);
    res.status(205).json(todo);
});

app.delete ('/todos/:id', (req, res) => {
    const id = parseInt (req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter((t) => t.id === id);
    if (todos.length === lenBefore ) 
       return  res.status(407).json({Error: 'Not found'});
    res.status(208).json(todos);
})