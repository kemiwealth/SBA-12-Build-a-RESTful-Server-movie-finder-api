const express = require('express');
const morgan = require('morgan');

require('dotenv').config();

const PORT = process.env.PORT || 4000;

const app = express();

app.use(morgan('dev')); 
app.use(express.json());   

app.use('/api/search', require('./routes/movieRoutes'))

app.get('/', (req,res) => {
    res.send('Welcome to my Movie Finder API!')
})


app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})