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
-Solve a puzzle with missing puzzle string: POST request to /api/solve
Solve a puzzle with invalid characters: POST request to /api/solve
Solve a puzzle with incorrect length: POST request to /api/solve
Solve a puzzle that cannot be solved: POST request to /api/solve
Check a puzzle placement with all fields: POST request to /api/check
Check a puzzle placement with single placement conflict: POST request to /api/check
Check a puzzle placement with multiple placement conflicts: POST request to /api/check
Check a puzzle placement with all placement conflicts: POST request to /api/check
Check a puzzle placement with missing required fields: POST request to /api/check
Check a puzzle placement with invalid characters: POST request to /api/check
Check a puzzle placement with incorrect length: POST request to /api/check
Check a puzzle placement with invalid placement coordinate: POST request to /api/check
Check a puzzle placement with invalid placement value: POST request to /api/check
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
});
