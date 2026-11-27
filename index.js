const fs = require("node:fs/promises");
const fsStream = require("node:fs");
const path = require('node:path');
const EventEmitter = require("node:events");
const eventEmitter = new EventEmitter();
const os = require("node:os");
const { pipeline } = require("node:stream");
const http = require("http");
let port = 8000;

// 1
// console.log(path.resolve("index.js"));

// 2 
// const absPath = path.resolve("index.js");

// function absolutePath(path) {
//     return JSON.stringify(path).split("\\")[JSON.stringify(path).split("\\").length - 1];
// }

// console.log(absolutePath(absPath));

// 3 

// const obj ={ dir: "/folder", name: "app", ext: ".js"}

// function createNewPath(givenObj) {

//     return `${givenObj.dir}/${givenObj.name}${givenObj.ext}`;

// }
// console.log(createNewPath(obj));

// 4

// const filePath = "/docs/readme.md";

// function retunreExtention(path) {

//     const splitedPath = JSON.stringify(path).split("/")[JSON.stringify(path).split("/").length -1];
//     const lastPath = splitedPath.split(".");
    
//     return `.${lastPath[lastPath.length - 1]}`
// }

// console.log(retunreExtention(filePath));

// 5

// const filePath = "/docs/readme.md";

// function retunreExtention(path) {

//     const splitedPath = JSON.stringify(path).split("/")[JSON.stringify(path).split("/").length -1];
//     const lastPath = splitedPath.split(".");
    
//     return {Name: lastPath[lastPath.length - 2] , EXT: lastPath[lastPath.length - 1]};
// }

// console.log(retunreExtention(filePath));

// 6

// const filePath = "/home/user/file.txt";

// function theGivenPathFunc(givenPath) {

//     return path.isAbsolute(givenPath);

// }

// console.log(theGivenPathFunc(filePath));

// 7

// function givenSegmants(...param) {
//     let newStrPath = "";
//     param.forEach(e => {
//         newStrPath += ("/" + e)
//     });
//     return newStrPath;
// }

// console.log(givenSegmants("src", "components", "App.js"));

// 8 

// const filePath = "./index.js";
// console.log(path.resolve(filePath));


// 9

// const fileOne = "/folder1";
// const fileTwo = "/folder2/file.txt";
// console.log(`${fileOne}${fileTwo}`);

// 10

// async function craeteFile() {
    
//     try {

//         await fs.writeFile("example.txt","Hello World", "utf-8")
//         console.log("File Created Successfully!")

//     } catch {

//         console.log("file dosn't created")

//     }
// }


// async function deleteFile() {
    
//     try {
        
//         await fs.unlink("example.txt");

//         console.log("file deleted successfully");
        
//     } catch {

//         console.log("there is an error has been happend")
        
//     }
// }

// craeteFile();
// deleteFile();

// 11 

// function createFolder() {

//     fs.mkdir("./photos",(err,succ) => {
//         if (succ) console.log("Directory Created successfully");
//         else if (err) console.log("Directory failed to be successfully");
//     })

// }
// createFolder();

// 12

// eventEmitter.on("start",()=>{
//     console.log("Welcome event triggered!");
// })
// eventEmitter.emit("start");

// 13

// eventEmitter.on("login", (params) => {
//     console.log(`User loged on: ${params}`);
// })

// eventEmitter.emit("login","Ahmed");

// 14

// async function readFile() {

//     try {

//         const data = await fs.readFile("./welcome.txt","utf-8")
//         console.log(data);
        
//     } catch {

//         throw new Error("Unable to locate the file");

//     }

// }

// readFile()

// 15

// async function writeFunction() {

//     await fs.writeFile("./asynck.txt","Asynck Save","utf-8")

// }
// writeFunction();

// 16

// fs.access("welcome.txt",(error) => {
//     if(error) console.log("file dosn't exist");

//     else console.log("file exist");
// })

// 17 

// function getPcData() {

//     return {Platform: os.platform(), Arch: os.arch()}
// }

// console.log(getPcData());

////////////////////////////////////////////////////

// 18.

// const stream = fsStream.createReadStream("./welcome.txt");
// stream.on("data",(chunk)=>{
//     console.log(chunk.toString())
// })

// 19.

// const streamRead = fsStream.createReadStream("./welcome.txt");
// const streamWrite = fsStream.createWriteStream("./write.txt");
// streamRead.pipe(streamWrite);

// 20.

// const readStream = fsStream.createReadStream("./welcome.txt");
// const writeStream = fsStream.createWriteStream("./write.txt");

// pipeline(readStream,writeStream,(err)=>{

//     try {
//         console.log("data transferred suc");
//     }catch {
//         console.log("data faild to be transferred!");
//     }

// })

///////////////////////////////////////////////////////////////////////////////////////////////////////

let allUsers = [{ id:1 , name: 'Abdo', age: '29', email: 'abdo@gmail.com' }];

let server = http.createServer((req,res)=>{


    if(req.method === "POST" && req.url === "/user" ) {
        res.writeHead(200, { "content-type": "application/json" });

        let singleUser = "";

        req.on("data",(chunk)=>{

            singleUser += chunk.toString();

        })

        req.on("end",()=>{
            const user = JSON.parse(singleUser);
            allUsers.some(ele => {
                if(ele.email === user.email)
                {
                    res.end(JSON.stringify({
                        message: "User Already Exist!",
                    }));
                
                }   else {

                    const newUser = {id: allUsers[allUsers.length-1].id+1 , ...user};
                    allUsers.push(newUser);

                    res.end(JSON.stringify({
                        message: "User Added Successfully!",
                    }))

                } 
            })

        })

    
    
    } else if(req.method === "POST" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);
        let body = "";
        console.log(id);

        req.on("data",(chunk)=>{
            body += chunk.toString();
        })

        req.on("end",()=>{

            let singleUser = allUsers.find(ele => {
                return ele.id === id
            })
    
            console.log(singleUser);
        })
    
    } else if(req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        req.on("end",()=>{

            let singleUser = allUsers.findIndex(ele => {
                return ele.id === id
            })

            allUsers.splice(singleUser,1);

            res.end(JSON.stringify({
                message: "User Deleted Successfully!",
            }))
    
        })

    } else if(req.method === "GET" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);
        
        let singUser = allUsers.find(ele => ele.id === id);
        res.end(JSON.stringify({
            user: singUser
        }))

    } else if(req.method === "GET" && req.url.startsWith("/user")) {

        res.writeHead(200, {
            "content-type": "application/json"
        });

        res.end(JSON.pars({
            users: allUsers
        }))

    }

    return res.end();

})


server.listen(port,()=>{
    console.log(`Hello listing on port ${port}`);
})