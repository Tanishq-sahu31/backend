// const movies = require("../data/movies");
console.log("✅ movieRoutes loaded");
const asyncHandler = require("../utils/asyncHandler");
const Movie = require("../models/Movie");
const express = require("express");
const { getAllMovies,createMovie,getMovieById,deleteMovie } = require("../controllers/movieController");
const router = express.Router();
router.get("/", (req, res) => {
    res.send("Hello Netflix Backend!");
});

router.use(express.json());
router.post("/movies", asyncHandler(createMovie));
router.get("/movies/:id", asyncHandler(getMovieById));
router.get("/movies", asyncHandler(getAllMovies));
router.delete("/movies/:id", asyncHandler(deleteMovie));


module.exports = router;