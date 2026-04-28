// Minimal UI helpers for micro-interactions
document.addEventListener('DOMContentLoaded', ()=>{
  // add small hover ripple on cells (CSS handles most)
  const board = document.getElementById('board');
  if(!board) return;
  board.addEventListener('mouseover', (e)=>{
    const cell = e.target.closest('.cell');
    if(cell) cell.style.transform = 'translateY(-1px)';
  });
  board.addEventListener('mouseout', (e)=>{
    const cell = e.target.closest('.cell');
    if(cell) cell.style.transform = '';
  });
});
