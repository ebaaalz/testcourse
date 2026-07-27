import express from "express"
const app=express();
const PORT=3000;
app.use(express.json())
let students=[
    {id:1,name:"ebaa","age":25},
    {id:2,name:"ahmed","age":45}]
//------------------------------get
app.get('/api/students',(req,res)=>{
    res.status(200).json({
        status:true,
        count:students.length,
        data:students})
    })
//------------------post
app.post('/api/students/',(req,res)=>{
const newstudent=req.body;
if (!newstudent.name || !newstudent.age) {
    return res.status(400).json({
        status:false,
        message:"Name and age are required"

    })}
    newstudent.id=students.length+1;
    students.push(newstudent);
    res.status(201).json({
        status:true,
        data:newstudent
    })

})

//----------------put


    app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})

