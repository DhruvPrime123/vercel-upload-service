// // This is used for getting user input.
// import { createInterface } from "node:readline/promises";
// import fs from "fs";
// import {
//   S3Client,
//   PutObjectCommand,
//   CreateBucketCommand,
// } from "@aws-sdk/client-s3";

//   // A region and credentials can be declared explicitly. For example
//   // `new S3Client({ region: 'us-east-1', credentials: {...} })` would
//   //initialize the client with those settings. However, the SDK will
//   // use your local configuration and credentials if those properties
//   // are not defined here.
//   const s3Client = new S3Client({ region: 'us-east-1', credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
//   }});

//   // Create an Amazon S3 bucket. The epoch timestamp is appended
//   // to the name to make it unique.
//   const bucketName = `test-bucket-${Date.now()}`;
//   await s3Client.send(
//     new CreateBucketCommand({
//       Bucket: bucketName,
//     }),
//   );

// //   // Put an object into an Amazon S3 bucket.
// //   await s3Client.send(
// //     new PutObjectCommand({
// //       Bucket: bucketName,
// //       Key: "my-first-object.txt",
// //       Body: "Hello JavaScript SDK!",
// //     }),
// //   );

// // fileName -> output/1213/src/App.jsx
// // filePath -> /Users/prime/Projects/vercel/output/1213/src/App.jsx
// export const uploadFile = async (fileName : string, localFilePath : string) => { 
//     const fileContent = fs.readFileSync(localFilePath);
//     const response = await s3Client.send(
//     new PutObjectCommand({
//         Bucket: bucketName,
//         Key: fileName,
//         Body: fileContent,
//     }));
//     console.log(response); 
// }

