const express = require("express");
const router = express.Router();
const staticNewsData = require('../static-news-data.json');

router.get('/news', function(req, res, next) {
    const startTime = Date.now();
    console.log(`[${new Date().toISOString()}] Serving static news data`);
    
    try {
        const parsed = [];
        const json = staticNewsData;
        
        if (!json.items || !Array.isArray(json.items)) {
            console.error(`[${new Date().toISOString()}] ERROR: Static data does not contain items array`);
            return res.status(500).json({ error: 'Invalid static data format' });
        }
        
        console.log(`[${new Date().toISOString()}] Processing ${json.items.length} news items from static data`);
        
        // Only return first 4 items to match original behavior
        json.items.slice(0, 4).forEach(obj => {
            if (obj.item) {
                const { headline, headlineUrl, postDateTime, modifiedDate, postSummary } = obj.item.additionalFields;
                parsed.push({ headline, headlineUrl, postDateTime, modifiedDate, postSummary });
            }
        });
        
        const duration = Date.now() - startTime;
        console.log(`[${new Date().toISOString()}] Successfully parsed ${parsed.length} items in ${duration}ms, sending response`);
        res.json(parsed);
    } catch (err) {
        const duration = Date.now() - startTime;
        console.error(`[${new Date().toISOString()}] ERROR after ${duration}ms:`, err.message);
        res.status(500).json({ 
            error: 'Failed to serve news data',
            message: err.message
        });
    }
});

module.exports = router;
