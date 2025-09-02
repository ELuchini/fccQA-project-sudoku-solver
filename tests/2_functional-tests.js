const chai = require("chai");
const chaiHttp = require("chai-http");
const assert = chai.assert;
const server = require("../server");
const puzzleS = require("../controllers/puzzle-strings").puzzlesAndSolutions;
console.log(puzzleS[0][0]);
console.log(puzzleS[0][1]);
chai.use(chaiHttp);

/*
---Solve a puzzle with valid puzzle string: POST request to /api/solve
---Solve a puzzle with missing puzzle string: POST request to /api/solve
---Solve a puzzle with invalid characters: POST request to /api/solve
---Solve a puzzle with incorrect length: POST request to /api/solve
---Solve a puzzle that cannot be solved: POST request to /api/solve
---Check a puzzle placement with all fields: POST request to /api/check
---Check a puzzle placement with single placement conflict: POST request to /api/check
---Check a puzzle placement with multiple placement conflicts: POST request to /api/check
---Check a puzzle placement with all placement conflicts: POST request to /api/check
---Check a puzzle placement with missing required fields: POST request to /api/check
---Check a puzzle placement with invalid characters: POST request to /api/check
---Check a puzzle placement with incorrect length: POST request to /api/check
---Check a puzzle placement with invalid placement coordinate: POST request to /api/check
---Check a puzzle placement with invalid placement value: POST request to /api/check
*/

suite("Functional Tests", () => {
  //Aprovechando chai, busquemos la forma de crear test que comanden la creación de código de la app.
  test("Solve a puzzle with valid puzzle string: POST request to /api/solve", function (done) {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: puzzleS[0][0] })
      .end(function (err, res) {
        console.log(res.body);
        assert.equal(res.status, 200);
        assert.equal(res.body.solution, puzzleS[0][1]);
        done();
      });
  });

  test("Solve a puzzle with missing puzzle string: POST request to /api/solve", function (done) {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: "" })
      .end(function (err, res) {
        console.log(res.body);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Required field missing");
        done();
      });
  });

  test("Solve a puzzle with invalid characters: POST request to /api/solve", function (done) {
    let invCharPuzzle = "testing.javascript" + ".".repeat(81 - 18);
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: invCharPuzzle })
      .end(function (err, res) {
        console.log(res.body);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Invalid characters in puzzle");
        done();
      });
  });

  test("Solve a puzzle with incorrect length: POST request to /api/solve", function (done) {
    let incLenPuzzle = "1234567890" + ".".repeat(81);
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: incLenPuzzle })
      .end(function (err, res) {
        console.log(res.body);
        assert.equal(res.status, 200);
        assert.equal(
          res.body.error,
          "Expected puzzle to be 81 characters long"
        );
        done();
      });
  });

  test("Solve a puzzle that cannot be solved: POST request to /api/solve", function (done) {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: puzzleS[6][0] })
      .end(function (err, res) {
        console.log(res.body);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Puzzle cannot be solved");
        done();
      });
  });

  test("Check a puzzle placement with all fields: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "D4",
        value: "2",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.valid, true, "Check Valid"); //{ "valid": true }
        done();
      });
  });

  test("Check a puzzle placement with single placement conflict: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "B5",
        value: "2",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.valid, false, "Check Valid"); //
        assert.deepEqual(res.body.conflict, ["row"], "Check Confllicts");
        done();
      });
  });

  test("Check a puzzle placement with multiple placement conflicts: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "D4",
        value: "1",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.valid, false, "Check Valid"); //{ "valid": false, "conflict": [ "row", "region" ] }
        assert.deepEqual(
          res.body.conflict,
          ["row", "region"],
          "Check Confllicts"
        );
        done();
      });
  });

  test("Check a puzzle placement with all placement conflicts: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "B3",
        value: "2",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.valid, false, "Check Valid"); //{ "valid": false, "conflict": [ "row", "column", "region" ] }
        assert.deepEqual(
          res.body.conflict,
          ["row", "column", "region"],
          "Check Confllicts"
        );
        done();
      });
  });

  test("Check a puzzle placement with missing required fields: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "B3",
        value: "",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Required field(s) missing"); //{ "error": "Required field(s) missing" }
        done();
      });
  });

  test("Check a puzzle placement with invalid characters: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "B3",
        value: "e",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Invalid value"); //{ "error": "Invalid value" }
        done();
      });
  });

  test("Check a puzzle placement with incorrect length: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6",
        coordinate: "D4",
        value: "2",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(
          res.body.error,
          "Expected puzzle to be 81 characters long"
        ); //
        done();
      });
  });

  test("Check a puzzle placement with invalid placement coordinate: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "54",
        value: "2",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Invalid coordinate"); //{ "error": "Invalid coordinate" }
        done();
      });
  });

  test("Check a puzzle placement with invalid placement value: POST request to /api/check", function (done) {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle:
          "..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..",
        coordinate: "D4",
        value: "e",
      })
      .end(function (err, res) {
        console.log(`Res: ${JSON.stringify(res.body)}`);
        assert.equal(res.status, 200);
        assert.equal(res.body.error, "Invalid value"); //{ "error": "Invalid value" }
        done();
      });
  });
});
