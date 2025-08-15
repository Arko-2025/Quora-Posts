const express=require("express");
const app=express();
const port=3000;
const path=require("path");
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");


app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public")));

app.use(express.urlencoded({extended:true}));

app.use(methodOverride("_method"));

let posts=[{
    id:uuidv4(),
    username:"Arka",
    content:"I love coding"
},
{
    id:uuidv4(),
    username:"Akash",
    content:"I love business"
},
{
    id:uuidv4(),
    username:"Aman",
    content:"I love sleep"
}];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    posts.push({ id,username,content});
    res.redirect("/posts");
})

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find(post=>post.id===id);
    res.render("show.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newcontent=req.body.content;
    let post=posts.find(post=>post.id===id);
    post.content=newcontent;
    res.redirect("/posts");
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find(post=>post.id===id);
    res.render("edit.ejs",{post});

})

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter(posts=>posts.id!==id);
    res.redirect("/posts");
})