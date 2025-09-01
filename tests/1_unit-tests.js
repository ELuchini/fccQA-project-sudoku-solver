const chai = require("chai");
const assert = chai.assert;

const { puzzlesAndSolutions } = require("../controllers/puzzle-strings.js");

const aPuzzle = puzzlesAndSolutions[0][0];
const aSolution = puzzlesAndSolutions[0][1];
let badPuzzle;

const Solver = require("../controllers/sudoku-solver.js");
let solver = new Solver();

suite("Unit Tests", () => {
  suite("Logic handles...", function () {
    test("a valid puzzle string of 81 characters", function () {
      console.log(`SolverV:  ${solver.validate(aPuzzle)}, Puzzle: ${aPuzzle}`);
      console.time("val");
      try {
        assert.isTrue(solver.validate(aPuzzle), "Validate Puzzle");
      } finally {
        console.timeEnd("val");
      }
    });

    test("a puzzle string with invalid characters", function () {
      badPuzzle = aPuzzle.slice(0, 71);
      badPuzzle += "javascript";
      /* console.log(
        `SolverV:  ${solver.validate(badPuzzle)}, Puzzle: ${badPuzzle}`
      ); */
      assert.isFalse(solver.validate(badPuzzle), "Validate Puzzle");
    });

    test("a puzzle string that is not 81 characters in length", function () {
      badPuzzle = aPuzzle.slice(0, 80);
      /* console.log(
        `SolverV:  ${solver.validate(badPuzzle)}, Puzzle: ${badPuzzle}`
      ); */
      assert.isFalse(solver.validate(badPuzzle), "Validate Puzzle");
    });

    test("a valid row placement", function () {
      //   console.log(solver.checkRowPlacement(aPuzzle, "B", 2, 5));
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "B", 2, 5),
        "Check Row Placement"
      ); //Value 5 in B2 is valid for row, but its invalid for region.
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "D", 4, 5),
        "Check Row Placement"
      );
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "F", 6, 5),
        "Check Row Placement"
      );
    });

    test("an invalid row placement", function () {
      console.time("checkRowP");
      try {
        assert.isFalse(
          solver.checkRowPlacement(aPuzzle, "D", 2, 1),
          "Check Row Placement"
        );
      } finally {
        console.timeEnd("checkRowP");
      }
    });

    test("a valid column placement", function () {
      console.time("checkColP");
      try {
        assert.isTrue(
          solver.checkColPlacement(aPuzzle, "C", 5, 5),
          "Check Column Placement"
        );

        assert.isTrue(
          solver.checkColPlacement(aPuzzle, "E", 9, 5),
          "Check Column Placement"
        );
        assert.isTrue(
          solver.checkColPlacement(aPuzzle, "H", 1, 5),
          "Check Column Placement"
        );
      } finally {
        console.timeEnd("checkColP");
      }
    });

    test("an invalid column placement", function () {
      assert.isFalse(
        solver.checkColPlacement(aPuzzle, "C", 5, 1),
        "Check Column Placement"
      );
    });

    test("a valid region (3x3 grid) placement", function () {
      assert.isTrue(
        solver.checkRegionPlacement(aPuzzle, "B", 2, 3),
        "Check Region Placement"
      );
    });

    test("an invalid region (3x3 grid) placement", function () {
      assert.isTrue(
        solver.checkRegionPlacement(aPuzzle, "B", 2, 3),
        "Check Region Placement"
      );
    });
  });

  suite("Basics", function () {
    test("Valid puzzle strings pass the solver", function () {
      console.time("SolverTime");
      try {
        assert.isTrue(solver.solve(aPuzzle), "Is a valid puzzle string");
      } finally {
        console.timeEnd("SolverTime");
      }
    });
    test("Invalid puzzle strings fail the solver", function () {});
    test("Solver returns the expected solution for an incomplete puzzle", function () {});
  });
});
