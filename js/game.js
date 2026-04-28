const boardEl = document.getElementById('board');
const resetBtn = document.getElementById('resetBtn');
const sizeSelect = document.getElementById('sizeSelect');

let size = 15;
let board = [];
let current = 1; // 1:black, 2:white
let finished = false;

function initBoard(n = 15){
  size = n;
  board = Array.from({length: n}, ()=>Array(n).fill(0));
  finished = false;
  current = 1;
  renderBoard();
}

function renderBoard(){
  boardEl.innerHTML = '';
  boardEl.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  boardEl.classList.add('board');
  for(let r=0;r<size;r++){
    for(let c=0;c<size;c++){
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.r = r;
      cell.dataset.c = c;
      cell.addEventListener('click', onCellClick);
      if(board[r][c]){
        const s = document.createElement('div');
        s.className = `stone ${board[r][c]===1? 'black':'white'} show`;
        cell.appendChild(s);
      }
      boardEl.appendChild(cell);
    }
  }
}

function onCellClick(e){
  if(finished) return;
  const r = +e.currentTarget.dataset.r;
  const c = +e.currentTarget.dataset.c;
  if(board[r][c] !== 0) return;
  board[r][c] = current;
  const s = document.createElement('div');
  s.className = `stone ${current===1? 'black':'white'} show`;
  e.currentTarget.appendChild(s);
  if(checkWin(r,c,current)){
    finished = true;
    setTimeout(()=> alert((current===1? '黑子':'白子') + ' 勝利！'), 50);
    return;
  }
  current = 3 - current; // switch
}

function checkWin(r,c,player){
  const dirs = [[1,0],[0,1],[1,1],[1,-1]];
  for(const [dr,dc] of dirs){
    let count = 1;
    for(let k=1;k<5;k++){
      const rr=r+dr*k, cc=c+dc*k;
      if(rr<0||cc<0||rr>=size||cc>=size) break;
      if(board[rr][cc]===player) count++; else break;
    }
    for(let k=1;k<5;k++){
      const rr=r-dr*k, cc=c-dc*k;
      if(rr<0||cc<0||rr>=size||cc>=size) break;
      if(board[rr][cc]===player) count++; else break;
    }
    if(count>=5) return true;
  }
  return false;
}

resetBtn.addEventListener('click', ()=> initBoard(size));
sizeSelect.addEventListener('change',(e)=> initBoard(+e.target.value));

initBoard(size);
