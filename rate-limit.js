const express = require('express')
const rateLimit = require('express-rate-limit')

const app = express()
const PORT = 7000

// --------------------------------------
const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 3, // each client only 3 requests allowed
    message: "Too many requests, please try again later"
})
// --------------------------------------

app.get("/api", limiter, (req, res) => {
    res.json({ message: "you are within rate limit!" })
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
