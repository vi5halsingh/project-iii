const Express = require('express')
const app = Express()
const authRoutes = require('./routers/auth.routes')
const postRoutes = require('./routers/post.routes')
const cookieParser = require('cookie-parser')

app.get('/',(req, res )=>{
    res.send("hey buddy welcome")
})
const jwt = require('jsonwebtoken')

app.use(Express.json())
app.use(cookieParser())
app.use('/api/auth',authRoutes)
app.use('/api/posts',postRoutes)


module.exports = app