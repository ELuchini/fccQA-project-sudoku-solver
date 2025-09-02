const { puzzlesAndSolutions } = require("./puzzle-strings");

class SudokuSolver {
  constructor() {
    this.rowName = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
  }

  validate(puzzleString) {
    //genero un regex para validar la puzzleString. Esta debe contener 81 caracteres, solo se admiten números entre 1-9 y el punto ".".
    const regex = /^[1-9.]{81}$/;
    if (!regex.test(puzzleString)) {
      return false;
    } else if (puzzleString) {
      for (let i = 0; i < puzzleString.length; i++) {
        if (puzzleString[i] !== ".") {
          const value = puzzleString[i];
          const col = (i % 9) + 1;
          const row = this.rowName[Math.floor(i / 9)];

          console.log(`Test: ${puzzleString[i]} Row: ${row} Col: ${col}`);
          const conflicts = this._getConflicts(puzzleString, row, col, value);

          if (conflicts) {
            // Si `_getConflicts` devuelve un arreglo (valor "truthy"), significa que hay un conflicto.
            console.log(`Conflict found: ${JSON.stringify(conflicts)}`);
            return null;
          }
        }
      }
    }
    return true;
    //return regex.test(puzzleString);
  }

  checkRowPlacement(puzzleString, row, column, value) {
    //if (!this.validate(puzzleString)) return null;
    column = parseInt(column);
    row = row.toLowerCase();
    let rowIndex = this.rowName.findIndex(
      (element) => element.toLowerCase() === row
    );
    let arrRow;

    arrRow = puzzleString.slice(rowIndex * 9, rowIndex * 9 + 9);
    arrRow = arrRow.slice(0, column - 1) + arrRow.slice(column);
    /*     console.log(
      `Valor de arreglo: ${arrRow} para coordenadas ${row}${column} y valor ${value}`
    ); */

    if (arrRow.includes(value)) {
      return false;
    }

    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    //if (!this.validate(puzzleString)) return null;
    column = parseInt(column);
    row = row.toLowerCase();
    let arrColumn = "";
    let rowIndex = this.rowName.findIndex(
      (element) => element.toLowerCase() === row
    );

    for (let i = 0; i < 9; i++) {
      if (i == rowIndex) {
        continue;
      }
      arrColumn += puzzleString[i * 9 + column - 1];
    }
    /*     console.log(
      `Valor de arreglo: ${arrColumn} para coordenadas ${row}${column} y valor ${value}`
    ); */

    if (arrColumn.includes(value)) {
      return false;
    }

    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    //if (!this.validate(puzzleString)) return null;
    column = parseInt(column);
    row = row.toLowerCase();
    let arrRegion;
    let rowIndex = this.rowName.findIndex(
      (element) => element.toLowerCase() === row
    );
    let regionRowStart = Math.floor(rowIndex / 3) * 3;
    let regionColStart = Math.floor((column - 1) / 3) * 3;

    arrRegion = "";
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let currentRow = regionRowStart + i;
        let currentCol = regionColStart + j;
        if (currentRow === rowIndex && currentCol === column - 1) {
          continue;
        }
        arrRegion += puzzleString[currentRow * 9 + currentCol];
      }
    }
    /*     console.log(
      `Valor de arreglo: ${arrRegion} para coordenadas ${row}${column} y valor ${value}`
    ); */

    if (arrRegion.includes(value)) {
      return false;
    }

    return true;
  }

  _getConflicts(puzzleString, row, column, value) {
    // Valid Format of response of check placement:
    // { "valid": false, "conflict": [ "row", "column", "region" ] }
    // { "valid": false, "conflict": [ "row", "region" ] }
    // { "valid": true }
    const conflicts = [];
    if (!this.checkRowPlacement(puzzleString, row, column, value)) {
      conflicts.push("row");
    }
    if (!this.checkColPlacement(puzzleString, row, column, value)) {
      conflicts.push("column");
    }
    if (!this.checkRegionPlacement(puzzleString, row, column, value)) {
      conflicts.push("region");
    }

    if (conflicts.length > 0) {
      return conflicts;
    }

    return false;
  }

  solve(puzzleString) {
    if (!this.validate(puzzleString)) return null;
    //console.log(puzzleString);

    let currentPuzzle = puzzleString;
    let lastPuzzleState;

    // Sigue intentando mientras el puzzle no esté resuelto y se sigan haciendo cambios.
    while (currentPuzzle.includes(".")) {
      lastPuzzleState = currentPuzzle; // Guarda el estado antes de la pasada
      const possibilities = Array(81)
        .fill(null)
        .map(() => new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]));

      for (let i = 1; i <= 9; i++) {
        for (let j = 1; j <= 9; j++) {
          const cellIndex = (i - 1) * 9 + (j - 1);

          if (currentPuzzle[cellIndex] === ".") {
            for (let k = 1; k <= 9; k++) {
              const valueAsString = k.toString(); // Los métodos check... esperan un string
              const conflict = this._getConflicts(
                currentPuzzle,
                this.rowName[i - 1],
                j,
                valueAsString
              );

              if (conflict) {
                possibilities[cellIndex].delete(k); //reduce the possibilities for that cell.

                if (possibilities[cellIndex].size === 1) {
                  currentPuzzle = this._replaceVal(
                    currentPuzzle,
                    cellIndex,
                    [...possibilities[cellIndex]][0]
                  );
                  //Reset search, because changing a cell changes conditions.
                  i = 0;
                  j = 0;
                  break;
                }
              }
            }
          } else {
            possibilities[cellIndex] = currentPuzzle[cellIndex];
          }
        }
      }

      // Si después de una pasada completa no cambió nada, el puzzle está atascado.
      if (lastPuzzleState === currentPuzzle) {
        console.log("Puzzle stuck!");
        console.log(`Last P: ${lastPuzzleState}`);
        console.log(possibilities);
        return false; // No se puede resolver con esta lógica
      }
    }

    // Si salimos del bucle while, es porque ya no hay '.', así que está resuelto.
    console.log(`Current P: ${currentPuzzle}`);
    return currentPuzzle;
  }

  _replaceVal(puzzleString, cellIndex, value) {
    let tempPString =
      puzzleString.slice(0, cellIndex) +
      value +
      puzzleString.slice(cellIndex + 1);
    console.log(`Temp P String replaceVal: ${tempPString}`);
    return tempPString;
  }
}

module.exports = SudokuSolver;
