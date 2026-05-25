const express = require('express')
const app = express()

const port = 8000;

app.use(express.json())

app.get('/message', (req, res) => { res.send({ message: 'Hellow!!!' }) })
app.listen(port, () => console.log('Listening to port 8000'))
