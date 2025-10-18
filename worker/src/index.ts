import {createClient} from 'redis'

async function processSubmissions() {
    try {
        const client = createClient({
        socket: {
            host: process.env.REDIS_HOST || "127.0.0.1",
            port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379
        }
        });
        await client.connect()
        while (true) {
            const popped_data = await client.brPop('submissions',0)
            console.log('Processing submission:', popped_data)
            await new Promise(resolve => setTimeout(resolve, 1000))
            // after running the users code (here with dummy await), we can send it to the pub/sub 
        }
    }
    catch (error) {
        console.error('Error FROM REDIS', error)
    }
}
processSubmissions()