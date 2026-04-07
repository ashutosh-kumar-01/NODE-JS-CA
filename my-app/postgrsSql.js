const { Client } = require("pg");

const client = new Client({
    host : 'localhost',
    user : 'postgres',
    password: "nikgoluashu@123",
    database: "collage",
    port : 5432
});

client.connect()
.then(() => console.log('connected to postgres'))
.catch(err => console.log('connection error', err));

module.exports = client;

// creation operation
async function addstudents(name, age){
    await client.query(
        'INSERT INTO students(name, age) VALUES ($1,$2)',
        [name, age]
    );
    console.log('student added successfully');
}

// read operation
async function getstudents(){
    const result = await client.query('SELECT * FROM students');
    console.log('students:', result.rows);
}

// update operation
async function updatestudents(id, name, age){
    await client.query(
        'UPDATE students SET name=$1, age=$2 WHERE id=$3',
        [name, age, id]
    );
    console.log('student updated successfully');
}

// delete operation
async function deletestudents(id){
    await client.query(
        'DELETE FROM students WHERE id=$1',
        [id]
    );
    console.log('student deleted successfully');
}

// run all operations
async function run(){
    await addstudents("ashu",20);
    await addstudents("ashuuuu",20);
    await getstudents();
    await updatestudents(2,"ashutosh",21);
    // await deletestudents(1);
    await getstudents();
    await client.end();
}
run();