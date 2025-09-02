"use strict";

const SudokuSolver = require("../controllers/sudoku-solver.js");

module.exports = function (app) {
  let solver = new SudokuSolver();

  app.route("/api/check").post((req, res) => {
    console.log(`REQ BODY: ${JSON.stringify(req.body)}`);
    const { puzzle, coordinate, value } = req.body;

    if (!puzzle || !coordinate || !value) {
      return res.json({ error: "Required field(s) missing" });
    }
    if (puzzle.length !== 81) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }
    if (/[^1-9.]/.test(puzzle)) {
      return res.json({ error: "Invalid characters in puzzle" });
    }
    if (!/^[A-I][1-9]$/i.test(coordinate)) {
      return res.json({ error: "Invalid coordinate" });
    }
    if (!/^[1-9]$/.test(value)) {
      return res.json({ error: "Invalid value" });
    }

    const r = coordinate.charAt(0);
    const c = coordinate.charAt(1);
    console.log(`Coordinate is ${r}, ${c}`);
    const checkConflicts = solver._getConflicts(puzzle, r, c, value);
    if (checkConflicts) {
      console.log(JSON.stringify(checkConflicts));
      return res.json({ valid: false, conflict: checkConflicts });
    }

    res.json({ valid: true }); //To make rapid testing web.
    //const response = solver(puzzle, coordinate, value);
    // Valid Format of response of check placement:
    // { "valid": false, "conflict": [ "row", "column", "region" ] }
    // { "valid": false, "conflict": [ "row", "region" ] }
    // { "valid": true }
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
