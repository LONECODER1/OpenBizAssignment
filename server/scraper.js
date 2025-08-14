// // const puppeteer = require("puppeteer");
// // const { Client } = require("pg");

// // (async () => {
// //   // 1. Connect to PostgreSQL
// //   const client = new Client({
// //     user: "postgres",
// //     host: "localhost",
// //     database: "postgres",
// //     password: "Alpha#2027",
// //     port: 5432,
// //   });
// //   await client.connect();

// //   // 2. Launch browser
// //   const browser = await puppeteer.launch({ headless: false });
// //   const page = await browser.newPage();

// //   // 3. Go to Udyam registration page
// //   await page.goto("http://localhost:5173/"); // replace with actual page URL

// //   // 4. Wait for the fields to load and scrape data
// //   const formData = await page.evaluate(() => {
// //     const getValue = (selector) => {
// //       const el = document.querySelector(selector);
// //       return el ? el.value.trim() : null;
// //     };

// //     return {
// //       aadhaarNumber: getValue("#aadhaarNumber"),     
// //       entrepreneurName: getValue("#entrepreneurName"),
// //       panNumber: getValue("#panNo"),
// //       panHolderName: getValue("#panHolderName"),
// //       dobOrDoi: getValue("#dobOrDoi"),
// //     };
// //   });

// //   console.log("Scraped Data:", formData);

// //   // 5. Insert into PostgreSQL
// //   const data = {
// //   entrepreneurName: scrapedData.entrepreneurName || null,
// //   panNumber: scrapedData.panNumber || null,
// //   panHolderName: scrapedData.panHolderName || null,
// //   aadhaarNumber: scrapedData.aadhaarNumber || null,
// //   dobOrDoi: scrapedData.dobOrDoi || null  // <-- use null if empty
// // };

// // await client.query(
// //   'INSERT INTO udyam_data (entrepreneur_name, pan_number, pan_holder_name, aadhaar_number, dob_or_doi) VALUES ($1, $2, $3, $4, $5)',
// //   [data.entrepreneurName, data.panNumber, data.panHolderName, data.aadhaarNumber, data.dobOrDoi]
// // );


// //   console.log("Data inserted into PostgreSQL");
// //   await browser.close();
// //   await client.end();
// // })();

// const puppeteer = require("puppeteer");
// const { Client } = require("pg");

// (async () => {
//   const client = new Client({
//     user: "postgres",
//     host: "localhost",
//     database: "postgres",
//     password: "Alpha#2027",
//     port: 5432,
//   });
//   await client.connect();

//   const browser = await puppeteer.launch({ headless: false });
//   const page = await browser.newPage();

//   await page.goto("http://localhost:5173/"); // replace with actual page URL

//   const formData = await page.evaluate(() => {
//     const getValue = (selector) => {
//       const el = document.querySelector(selector);
//       return el ? el.value.trim() : null;
//     };

//     return {
//       aadhaarNumber: getValue("#aadhaarNumber"),
//       entrepreneurName: getValue("#entrepreneurName"),
//       panNumber: getValue("#panNo"),
//       panHolderName: getValue("#panHolderName"),
//       dobOrDoi: getValue("#dobOrDoi"),
//     };
//   });
//   console.log("formData = > ", formData);
  
//   console.log("Scraped Data:", formData);

//   // Convert empty strings to null for safe insertion
//   const data = {
//     entrepreneurName: formData.entrepreneurName || null,
//     panNumber: formData.panNumber || null,
//     panHolderName: formData.panHolderName || null,
//     aadhaarNumber: formData.aadhaarNumber || null,
//     dobOrDoi: formData.dobOrDoi || null,
//   };

//   await client.query(
//     'INSERT INTO udyam_data (entrepreneur_name, pan_number, pan_holder_name, aadhaar_number, dob_or_doi) VALUES ($1, $2, $3, $4, $5)',
//     [data.entrepreneurName, data.panNumber, data.panHolderName, data.aadhaarNumber, data.dobOrDoi]
//   );

//   console.log("Data inserted into PostgreSQL");

//   await browser.close();
//   await client.end();
// })();
