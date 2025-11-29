

const express = require('express')

const movieRoutes = express.Router();
const movieController = require('../controllers/movieController')

movieRoutes.get('/', (req, res) => {
    res.send('Sending all the movies...')
})

movieRoutes.get('/search', movieController.searchMovies)

movieRoutes.get('/movies/:id', movieController.getMovieDetails)

module.exports = movieRoutes