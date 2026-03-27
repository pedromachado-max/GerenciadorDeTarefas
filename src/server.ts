import Fastify from 'fastify'
import {} from './config/env.js'

const app = Fastify({logger:true})

app.listen({port:3333}).then(()=>{
    console.log('Server')
})