"use strict";

const SudokuSolver = require("../controllers/sudoku-solver.js");

module.exports = function (app) {
  let solver = new SudokuSolver();

  app.route("/api/check").post((req, res) => {
    console.log(`REQ BODY: ${JSON.stringify(req.body)}`);
    const { puzzle, coordinate, value } = req.body;
    if (!puzzle || !coordinate || !value) {
      return res.json({ error: "Required field(s) missing" });
    } else if (puzzle.length !== 81) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }
    res.json({ valid: true }); //To make rapid testing web.
    //const response = solver(puzzle, coordinate, value);
  });

  app.route("/api/solve").post((req, res) => {
    console.log(req.body);
    const { puzzle } = req.body;
    const validation = solver.validate(puzzle);
    console.log(validation);

    if (!puzzle) {
      return res.json({ error: "Required field missing" });
    } else if (puzzle.length !== 81) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }

    if (validation === null) {
      return res.json({ error: "Puzzle cannot be solved" });
    } else if (validation === false) {
      return res.json({ error: "Invalid characters in puzzle" });
    }

    const response = solver.solve(puzzle);
    if (response) {
      return res.json({ solution: response });
    }

    return res.json({ error: "Puzzle cannot be solved" });
  });
};
