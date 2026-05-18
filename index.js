const express = require("express");
const app = express();
const port = 8081;
const path = require("path");
const {v4: uuidv4} = require('uuid');
const methodOverride = require('method-override')

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id :uuidv4(),
        username: "facebook",
        content: "hello guys we added new features.."
    },
    {
        id :uuidv4(),
        username: "ritasharma",
        content: "i got selected for my first internship",
    },
    {
        id : uuidv4(),
        username: "nisargatelang",
        content: "Hard work is important to achieve success"
    }
];

app.get("/posts", (req, res) => {
    res.render("index", { posts });
});

app.get("/posts/new",(req,res)=>{
    res.render("new");
});

app.post("/posts", (req,res)=>{
    let {username, content} = req.body ;
    let id = uuidv4();
    posts.push({id,username,content})
    res.redirect("/posts")
});

app.get("/posts/:id", (req,res)=>{
    let {id}= req.params;
    let post = posts.find((p)=>p.id===id);
    if (!post) {
        return res.send("Post not found");
    }
    res.render("show",{post})
});

app.patch("/posts/:id", (req,res) =>{
    let {id}= req.params;
    let {content} = req.body;
    let post = posts.find((p)=>p.id===id);
    post.content =content;
    if (!post) {
        return res.send("Post not found");
    }
    res.redirect("/posts")
})

app.get("/posts/:id/edit", (req,res)=>{
    let {id}= req.params;
    let post = posts.find((p)=>p.id===id);
    if (!post) {
        return res.send("Post not found");
    }
    res.render("edit", { post });
})

app.delete("/posts/:id",(req,res)=>{
    let {id}= req.params;
    posts = posts.filter((p)=>p.id!==id);
    res.redirect("/posts") 
})

app.listen(port, () => {
    console.log("listening to port: " + port);
});