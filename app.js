const express = require('express');
const path = require('path');
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    },
    {
        id: 4, 
        name: "Tarak Mehta",
        course: "Writer",
        age: 46,
        feesPaid: true,
        marks: 92
    },
    {
        id: 5,
        name: "Champaklal Gada",
        course: "Spiritual Teacher",
        age: 78,
        feesPaid: false,
        marks: 14
    },
    {
        id: 6,
        name: "Roshan Sing Sodhi",
        course: "Mechanical Engineer",
        age: 54,
        feesPaid: false,
        marks: 0
    }
    ]

app.get("/", (req,res)=>{
    res.render("dashboard", {
        students: students
    })
})

app.get("/students", (req,res)=>{
    
res.render("students", {
    students : students
})
})

app.get("/students/:id", (req, res)=>{
    const studentId = Number(req.params.id);
    const foundStudent = students.find(s=>s.id===studentId);
    
    if(!foundStudent){
        return res.status(404).send('Student not found');
    }
    res.render("student-details",{ s: foundStudent});
})

app.listen(3000, ()=>{
    console.log("App is running on 3000 port")
})