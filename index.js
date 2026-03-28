import { createClient } from 'redis'

const client = await createClient({
  url: 'redis://babytutu:testpassword@localhost:6380/0',
})
  .on('error', (err) => {
    console.log('Redis Client Error', err)
    process.exit(1)
  })
  .connect()

await client.set('key', 'value')
const value = await client.get('key')

client.destroy()

console.log(value)

process.exit(0)
