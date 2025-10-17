import {createClient} from 'redis'

const client = createClient()
async function processSubmissions() {
    await client.connect()
    while (true) {
        try {
            const popped_data = await client.brPop('submissions',0)
            console.log('Processing submission:', popped_data)
            await new Promise(resolve => setTimeout(resolve, 1000))
            // after running the users code (here with dummy await), we can send it to the pub/sub 
            
        } catch (error) {
            console.error('Error processing submissions:', error)
        }
    }
}
processSubmissions()