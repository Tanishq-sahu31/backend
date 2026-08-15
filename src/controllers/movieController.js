const Movie = require("../models/Movie");
const ApiError = require("../utils/ApiError");

async function getAllMovies(req, res) {
   
 //throw new Error("Movie not found");
    // try {
    //     const movies = await Movie.find();

    //     res.json(movies);
    // } catch (error) {
    //     console.error(error);

    //     res.status(500).json({
    //         message: "Internal Server Error"
    //     });
    // }
     const movies = await Movie.find();

        res.json(movies);
}

async function createMovie(req, res) {
    // try {
    //     const { title } = req.body;

    //     if (!title) {
    //         return res.status(400).json({
    //             message: "Title is required"
    //         });
    //     }

    //     const movie = await Movie.create({
    //         title
    //     });

    //     res.status(201).json(movie);

    // } catch (error) {
    //     console.error(error);

    //     res.status(500).json({
    //         message: "Internal Server Error"
    //     });
    // }
    const { title } = req.body;

        if (!title) {
           throw new ApiError(404,"Title is req");
        }

        const movie = await Movie.create({
            title
        });

        res.status(201).json(movie);
}

async function getMovieById(req, res) {
    // try {
    //     const movie = await Movie.findById(req.params.id);

    //     if (!movie) {
    //         return res.status(404).json({
    //             message: "Movie not found"
    //         });
    //     }

    //     res.json(movie);

    // } catch (error) {
    //     console.error(error);

    //     res.status(500).json({
    //         message: "Internal Server Error"
    //     });
    // }
     const movie = await Movie.findById(req.params.id);

        if (!movie) {
            // return res.status(404).json({
            //     message: "Movie not found"
            // });
             throw new ApiError(404,"Movie not found");
        }

        res.json(movie);
}

async function deleteMovie(req, res) {
    // try {
    //     const movie = await Movie.findByIdAndDelete(req.params.id);

    //     if (!movie) {
    //         return res.status(404).json({
    //             message: "Movie not found"
    //         });
    //     }

    //     res.json({
    //         message: "Movie deleted successfully"
    //     });

    // } catch (error) {
    //     console.error(error);

    //     res.status(500).json({
    //         message: "Internal Server Error"
    //     });
    // }
     const movie = await Movie.findByIdAndDelete(req.params.id);

        if (!movie) {
            // return res.status(404).json({
            //     message: "Movie not found"
            // });
            throw new ApiError(404,"Movie not found");
        }

        res.json({
            message: "Movie deleted successfully"
        });

}

module.exports = {
    getAllMovies,
    createMovie,
    getMovieById,
    deleteMovie
};