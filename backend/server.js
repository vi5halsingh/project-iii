require('dotenv').config()
const app  =  require('./src/app')
const db  = require('./src/db/confng')
db()
app.listen(3000 ,()=>{
console.log("server is nunning now  ")
})