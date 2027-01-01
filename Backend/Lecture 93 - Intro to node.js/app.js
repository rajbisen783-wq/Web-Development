const fs = require("node:fs"); // CommonJs method to load module in file
const fsP = require("node:fs/promises"); // only promise based
const path = require("node:path");
const os = require("node:os");

// console.log("1");

// synchronous

// fs.writeFileSync("hello.txt", "Hello, I am Raj.");
// console.log("data write ho gaya");

// callback-based asynchronous

// fs.writeFile(
//     "hello.txt", "Hii",
//     (err) => {
//         if (err) {
//             console.log("Bhai error ho gaya");
//         }
//         console.log("data write ho gaya");
//     },
// );

// promise based asynchronous

async function writeFile(data = "Hii this is from promise based fs") {
    try {
        await fsP.writeFile("hello.txt", data);
        console.log("data write ho gaya");
    } catch (error) {
        console.log(error.message);
    }
}
// writeFile(`Hi, Kya hal
//     chal hai dosto
//     badhiya`);

async function readFile(params) {
    try {
        const data = await fsP.readFile("hello.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// readFile();
// console.log("2");

let student = {
    name: "Dhruv",
    age: 19,
    gender: "male",
};

async function writeJson() {
    try {
        await fsP.writeFile("students.json", JSON.stringify(student, null, 2));
    } catch (error) {
        console.log(error.message);
    }
}
// writeJson();

async function readJson() {
    try {
        const data = await fsP.readFile("students.json", "utf-8");
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readJson();

async function append() {
    try {
        await fsP.appendFile("students.json", JSON.stringify(student, null, 2));
        await fsP.appendFile("hello.txt", "Hello ji\n");
    } catch (error) {
        console.log(error.message);
    }
}

append();

async function deleteFile(path) {
    try {
        await fsP.unlink(path);
    } catch (error) {
        console.log(error.message);
    }
}

// deleteFile("students.json");

async function createFolder(params) {
    try {
        await fsP.mkdir("media/photo/2026", {
            recursive: true,
        });
        // await fsP.writeFile("media/photo/2026/image.png", "photo");
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder();

async function readFolder() {
    try {
        const data = await fsP.readdir(
            ".",
            {recursive: true},
        );
    } catch (error) {
    console.log(error.message);
    }
}

// readFolder();

// console.log(__dirname);
// console.log(__filename);

async function readUsers(params) {
    try {
        const data = await fsP.readFile(path.join("data", "users.json"), "utf-8");
        console.log(data);
    } catch (error) {
    console.log(error.message);
    }
}

// readUsers();

// console.log(path.join("data", "users.json")); // data/users.json
// console.log(path.resolve("data", "users.json")); // \Users\rajbi\OneDrive\Desktop\Web Development\data\users.json
// console.log(path.basename("media/photo/2026")); // 2026
// console.log(path.extname("media/photo/2026/img.png")); // .png
// console.log(path.isAbsolute(__dirname)); // true
// console.log(path.parse("media/photo/2026/img.png"));

// console.log(os.arch());
// console.log(os.availableParallelism());
// console.log(os.cpus().length);
// console.log(os.machine());
// console.log(os.uptime());
// console.log(os.platform());
// console.log(os.totalmem());
// console.log(os.freemem());
// console.log(os.release());