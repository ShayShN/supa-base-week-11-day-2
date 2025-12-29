import express from "express"
import { config } from 'dotenv'
import routerUsers from "./routs/usersR.js"
config()

const app = express()
const port = process.env.EXPRESS_PORT

app.use(express.json())

app.use("/", routerUsers)

app.listen(port, ()=>{
    console.log(`server running on  http://localhost:${port}`);
})