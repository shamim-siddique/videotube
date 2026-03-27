import express from 'express'
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('server is ready')
})

app.get('/api/jokes',(req,res)=>{
    const jokes = [
        {
            id:1,
            title:'A joke',
            content: 'This is a joke'
        },
        {
            id:2,
            title:'A Another joke',
            content: 'This is a another joke'
        },
        {
            id:3,
            title:'A Third joke',
            content: 'This is a third joke'
        },
        {
            id:4,
            title:'A Fourth joke',
            content: 'This is a fourth joke'
        },
        {
            id:5,
            title:'A Five joke',
            content: 'This is a five joke'
        },
    ]
    res.send(jokes)
})

app.listen(port, () => {
    console.log(`server is run on port ${port}`)
})
