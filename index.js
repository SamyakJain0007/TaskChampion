const express=require('express');
const app=express();
const fs=require("fs");
app.set('view engine','ejs');
app.use(express.json());
const path=require('path');
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")))
app.get("/",function(req,res){
    fs.readdir(`./files`,(err,files)=>{
        res.render("index",{files:files});
        // console.log(files);
    })
});
app.post("/create",function(req,res){
        fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,(err)=>{
            res.redirect("/");
        })
});
app.get("/file/:filename",function(req,res){
   fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
    res.render("show", {filename : req.params.filename ,filedata:filedata});

})
});
app.get(
    "/edit/:filename",function(req,res){
    res.render("edit", {filename : req.params.filename});
});
app.post("/edit",(req,res)=>{
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,function(err){
        res.redirect("/")
    })
})

app.post('/delete/:filename', (req, res) => {
     const filename = req.params.filename;
  const fileDir = path.join(__dirname, 'files'); 
  const filePath = path.join(fileDir, filename);

fs.unlink(filePath, (err) => {
      if (err) {
        return res.status(500).send('Error deleting file');
      }
      res.redirect('/'); 
    });
  });
   

app.listen(3000,()=>{
    console.log("listning to port 3000")
})