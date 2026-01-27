// server ko create krna
// server ko config krna

const express = require("express");


const app = express()


app.use(express.json());

const notes = []

// post

app.post("/notes",(req,res)=>{
    console.log(req.body)
    notes.push(req.body);
    res.status(201).json({
        message:"note created sucessfully"
    })
})


// get

app.get("/notes",(req,res)=>{
    res.status(200).json({
        notes:notes
    })
})


// delete
app.delete("/notes/:indx",(req,res)=>{
    delete notes[req.params.indx]

    res.status(204).json({
        message:"note deleted sucessfully"

    })
})

// patch

app.patch("/notes/:indx",(req,res)=>{
    notes[req.params.indx].descript = req.body.descript

    res.status(200).json({
        message :"we have updates the description"
    })
})


module.exports = app;