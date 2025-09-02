const chai = require("chai");
const assert = chai.assert;

const { puzzlesAndSolutions } = require("../controllers/puzzle-strings.js");

const aPuzzle = puzzlesAndSolutions[0][0];
const aSolution = puzzlesAndSolutions[0][1];
const regex = /^\d{81}$/; //Valid puzle string completed.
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
        "Check Row Placement Alternative 1"
      ); //Value 5 in B2 is valid for row, but its invalid for region.
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "D", 4, 5),
        "Check Row Placement Alternative 2"
      );
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "F", 6, 5),
        "Check Row Placement Alternative 3"
      );
      assert.isTrue(
        solver.checkRowPlacement(aPuzzle, "f", "6", "5"),
        "Check Row Placement - Uppercase / Lowercase - String / Number"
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
        assert.isTrue(
          solver.checkColPlacement(aPuzzle, "h", "1", "5"),
          "Check Column Placement - Uppercase / Lowercase - String / Number"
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
      assert.isTrue(
        solver.checkRegionPlacement(aPuzzle, "b", "2", "3"),
        "Check Region Placement - Uppercase / Lowercase - String / Number"
      );
    });

    test("an invalid region (3x3 grid) placement", function () {
      assert.isFalse(
        solver.checkRegionPlacement(aPuzzle, "B", 2, 2),
        "Check Region Placement"
      );
    });
  });

  suite("Basics", function () {
    test("Valid puzzle strings pass the solver", function () {
      console.time("SolverTime");

      try {
        let solvedPuzzle = solver.solve(aPuzzle);
        assert.match(
          solvedPuzzle,
          regex,
          "Solver returns a valid puzzle solved with a string of 81 digits (1-9)"
        );
        assert.strictEqual(
          solvedPuzzle,
          aSolution,
          "Solver returns the expected solution for an valid puzzle"
        );
        if (solvedPuzzle === aSolution) {
          console.log("It's the same!");
        }
      } finally {
        console.timeEnd("SolverTime");
      }
    });

    test("Invalid puzzle strings fail the solver", function () {
      let secBadPuzzle = "a" + ".".repeat(80);
      assert.isNull(
        solver.solve(secBadPuzzle),
        "Invalid puzzle strings fail the solver"
      );
    });

    test("Solver returns the expected solution for an incomplete puzzle", function () {
      let trunkedPuzzle = aPuzzle.slice(0, 77);
      let solvedPuzzle = solver.solve(trunkedPuzzle);

      // Primero, comprueba si el formato de la solución es correcto

      assert.notMatch(
        solvedPuzzle,
        regex,
        "The solution should be a string of 81 digits (1-9)"
      );
    });
  });

  suite("Eduardo, debugging", function () {
    test("Test 8: check falla con column", function () {
      const testPuzle =
        "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..";
      const resultJson = ["row", "column"];
      const solverRes = solver._getConflicts(testPuzle, "A", 1, "1"); //Determinar tipos en checks.
      console.log(
        JSON.stringify(solverRes) +
          " " +
          typeof solverRes +
          " vs " +
          JSON.stringify(resultJson) +
          " " +
          typeof resultJson +
          "."
      );
      assert.deepEqual(solverRes, resultJson, "Comprobación valor salida.");
    });
  });
});
