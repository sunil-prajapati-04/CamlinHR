import {createClient} from 'redis';
import { config } from 'dotenv';
config();

const redisClient = createClient({
    url:`redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
})

redisClient.on('connect',()=>{
    console.log("redis connected");
})

redisClient.on('error',(err)=>{
    console.log("redis failed to connect",err);
})

await redisClient.connect();

export default redisClient;
