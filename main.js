const board = document.getElementById("chessboard")
const width = 8

const startPieces = [
  brook, bknight, bbishop, bqueen, bking, bbishop, bknight, brook,
  bpawn, bpawn, bpawn, bpawn, bpawn, bpawn, bpawn, bpawn,
  '', ' ', ' ', ' ', ' ', ' ', ' ', ' ',
  '', ' ', ' ', ' ', ' ', ' ', ' ', ' ',
  '', ' ', ' ', ' ', ' ', ' ', ' ', ' ',  
    '', ' ', ' ', ' ', ' ', ' ', ' ', ' ',
    wpawn, wpawn, wpawn, wpawn, wpawn, wpawn, wpawn, wpawn,
    wrook, wknight, wbishop, wqueen, wking, wbishop, wknight, wrook
] 

function createBoard() {
    startPieces.forEach((startPiece, i) => {
       const square = document.createElement('div')
       square.innerHTML= startPiece
       square.classList.add('square')
       square.setAttribute('square-id', i)
       // square.classList.add('green')
       const row = Math.floor( (63 - i)/8) + 1
       if (row%2 === 0) {
        square.classList.add(i%2 === 0 ? "green" : "aqua")
       } else {
        square.classList.add(i%2 === 0 ? "aqua" : "green")
       }
       board.append(square)
    })
}

createBoard()

 