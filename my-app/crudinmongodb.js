// Import mongoose to connect Node.js with MongoDB
const mongoose = require("mongoose");

// Connect MongoDB database
mongoose.connect("mongodb://127.0.0.1:27017/college")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Create Student Schema
const studentSchema = new mongoose.Schema({
    id:{
        type:Number,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        min:1
    }
});

// Create Model
const Student = mongoose.model("Student", studentSchema);


// CREATE (Add Student)
async function addStudent(){
    const student = new Student({
        id:1,
        name:"Ashutosh Kumar",
        age:20
    });

    await student.save();
    console.log("Student Added");
}


// READ (Get Students)
async function getStudents(){
    const students = await Student.find();
    console.log(students);
}


// UPDATE (Update Student)
async function updateStudent(){
    await Student.updateOne(
        {id:1},
        {$set:{name:"Ashutosh Rajput"}},
        {$set:{age:22}}
    );
    console.log("Student Updated");
}


// DELETE (Delete Student)
async function deleteStudent(){
    await Student.deleteOne({id:1});
    console.log("Student Deleted");
}


// Run all CRUD operations
async function run(){
    await addStudent();
    await getStudents();
    await updateStudent();
    // await deleteStudent();
    mongoose.connection.close();
}

run();