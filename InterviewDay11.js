const user ={
    name: "Aprajita Kumari",
    age: ()=>{
        return 25
    },
    email: "aprajita@gmail.com",
    Company: "HCL Technologies",
}

const jsonString = JSON.stringify(user)

console.log(jsonString);