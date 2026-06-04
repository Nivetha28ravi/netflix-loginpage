const express = require("express")
const cors = require("cors")


const app = express()
app.use(cors())

var email= "nivekishu03@gmail.com"

app.use(express.urlencoded({extended:true}))

app.get("/login",function(req,res){
  if(req.query.email === email)
  {
    res.send(true)
  }
  else{
    res.send(false)
  }
})

const PORT = process.env.PORT || 3003

app.listen(PORT,function(){
  console.log("Server Started")
})