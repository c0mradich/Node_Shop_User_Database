const express = require("express")
const router = express.Router()

router.get("/", (req, res)=>{
    console.error("SUKA BLYAT")
})

module.exports = router