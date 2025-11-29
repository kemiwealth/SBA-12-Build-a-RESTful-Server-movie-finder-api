const axios = require("axios");

async function searchMovies(req, res) {
  const title = req.query.title?.trim();
  if (!title) {
    return res.status(400).json({ error: "Title query parameter is required" });
  }

  try {
    const response = await axios.get(
      `http://www.omdbapi.com/?s=${title}&apikey=${process.env.OMDB_API_KEY}`
    );

    res.json(response.data.Search);
  } catch (error) {
    if (error.response) {

      console.error("API Error:", error.response.status, error.response.data);
      res
        .status(error.response.status)
        .json({ message: "Error fetching data from external API." });
    } else {

      console.error("Network Error:", error.message);
      res.status(500).json({ message: "A network error occurred." });
    }
  }
}

async function getMovieDetails(req, res) {
  const id = req.params.id?.trim();
  if (id === undefined) {
    return res.status(400).json({ error: "ID parameter is required" });
  }

  try {
    const response = await axios.get(
      `http://www.omdbapi.com/?i=${id}&apikey=${process.env.OMDB_API_KEY}`
    );

    res.json(response.data);
  } catch (error) {
    if (error.response) {

      console.error("API Error:", error.response.status, error.response.data);
      res
        .status(error.response.status)
        .json({ message: "Error fetching data from external API." });
    } else {
    
      console.error("Network Error:", error.message);
      res.status(500).json({ message: "A network error occurred." });
    }
  }
}

module.exports = { searchMovies, getMovieDetails };