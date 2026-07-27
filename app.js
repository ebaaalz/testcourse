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
app.put('/api/students/:id',(req,res)=>{
    const studentId=parseInt(req.params.id);
    const {name,age}=req.body;
    const student=students.find(s => s.id  === studentId);
   if(!student){
    return res.status(404).json({
        success:false,
        message:"Student not found"

    })}

    if(name){
        student.name=name;
    }
    if(age){
        student.age=age;
    }
    res.status(200).json({
        status:true,
        message:"Student updated successfully",
        data:student
    })


})
    app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})

