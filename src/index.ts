import express from "express";
import cors from "cors";
import fs from "fs";
import generateRandomId from "./utils/randomIdGenerator.js";
import { simpleGit, } from 'simple-git';
import { getAllFiles } from "./utils/getAllFiles.js";
import path from "path";
// import { uploadFile } from "./utils/aws.js";
import { createClient } from "redis";
const publisher = createClient();
publisher.connect();

const app = express(); 
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => { 
    res.send("hi there" ); 
})

app.post("/deploy", async (req, res) => {
    const repoUrl = req.body.repoUrl;
    const id = generateRandomId(); 
    const git = simpleGit();
    // await git.addRemote('origin', '...remote.git');
    await git.clone("https://github.com/DhruvPrime123/basic-frontend", `./dist/output/${id}`);
    res.send({ id });
    // const files = getAllFiles(path.join(__dirname, `output/${id}`));
    //upload each file to s3/r2 
    // files.forEach(file => { 
    //     uploadFile(file.slice(__dirname.length + 1), file);
    // })

    publisher.lPush("build-queue", id);
});

app.listen(3000, () => { 
    console.log("Server is running on http://localhost:3000"); 
})


export const fileUploadWithPath = async (filePath : string, localFilePath : string) => { 
    const fileContent = fs.readFileSync(localFilePath);
    return fileContent;
}