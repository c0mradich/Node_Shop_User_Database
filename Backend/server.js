//Variables
const express = require("express")
const cookieParser = require("cookie-parser")
const compression = require("compression")
const session = require("cookie-session")
const cors = require("cors")
const errorhandler = require("errorhandler")
const userRouter = require("./routers/UserRouter")
const path = require('path');


require('dotenv').config();

const app = express()

//Settings
app.set('view engine', 'ejs')
app.set("views", path.join(__dirname, "views"))

//Middleware
app.use(express.json({limit: '10kb'}))
app.use(cors())
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))
app.use(compression({ level: 6, threshold: 1024 }));
app.use("/users", userRouter);

app.use(session({
  name: 'session',
  keys: ['secret1', 'secret2'],
  maxAge: 24 * 60 * 60 * 1000 // 1 day
}));

if (process.env.NODE_ENV === "development"){
    app.use(errorhandler())
}

//Main functionality
app.get('/', (req, res)=>{
    res.render('home', {})
})


const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`Server started at port ${PORT}`)
})