import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { Pool } from 'pg';
import puppeteer from 'puppeteer';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'OpenBiz',
    password: 'Alpha#2027',
    port: 5432
});

// Puppeteer scraping function
async function scrapeUdyam(aadhaarNumber, entrepreneurName) {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // Replace with actual Udyam portal URL
    await page.goto('http://localhost:5173/ ', { waitUntil: 'networkidle2' });

    // Replace selectors with actual form selectors
    await page.type('#aadhaarNumber', aadhaarNumber);
    await page.type('#entrepreneurName', entrepreneurName);

    await page.click('#verifyButton');
    await new Promise(resolve => setTimeout(resolve, 2000));

    const scrapedData = await page.evaluate(() => {
        return {
            status: document.querySelector('#status')?.innerText || '',
            details: document.querySelector('#details')?.innerText || ''
        };
    });

    await browser.close();
    return scrapedData;
}

app.post('/api/aadhaar', async (req, res) => {
    const { aadhaarNumber, entrepreneurName, consent } = req.body;

    try {
        // Scrape the Udyam data
        const scraped = await scrapeUdyam(aadhaarNumber, entrepreneurName);

        // Save to database
        const query = `
            INSERT INTO udyam_data(aadhaar_number, entrepreneur_name, consent, status, details)
            VALUES ($1, $2, $3, $4, $5) RETURNING *;
        `;
        const values = [aadhaarNumber, entrepreneurName, consent, scraped.status, scraped.details];

        const result = await pool.query(query, values);

        res.status(200).json({ message: 'Data scraped and saved successfully', data: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error scraping or saving data', error: err });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
