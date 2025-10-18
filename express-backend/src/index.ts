import express from "express"
import { createClient } from "redis"
const PORT = 3000

const app = express()
app.use(express.json())
const client = createClient({
  socket: {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379
  }
});

app.post('/submit', async (req,res)=>{
    const probemId = req.body.probemId
    const code = req.body.code
    const language = req.body.language
    try {
        await client.lPush("submissions", JSON.stringify({probemId, code, language }))
        res.status(200).send("submission recieved and stored")
    } catch (error) {
        console.error("Error storing submission:", error)
        res.status(500).json({message:"Internal Server Error"})   
    }
})

async function startServer(){
    try{
        await client.connect();
        console.log("Redis client connected!");

        app.listen(PORT, ()=>{
            console.log("Server started on port:", PORT);
        })
    }
    catch(error){
        console.error("Error starting the server!", error)
    }
}
startServer()