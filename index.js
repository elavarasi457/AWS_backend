const e=require("express")
const c=e();
c.set("view engine","hbs");
c.get("/",(req,res)=>{
    res.render("index.hbs");
})
c.listen(3333,()=>{
    console.log("jeeva backend connect");
})