//creating 2d matrix and adding them

//creating matrix
function createMatrix(m, n) {
  const matrix = [];
  for (let i = 0; i < m; i++) {
    matrix[i] = [];
    for (let j = 0; j < n; j++) {
      matrix[i][j] = 0;
    }
  }
  return matrix;
}
console.log(createMatrix(2, 3));

//adding matrices
const A = [
  [1, 2],
  [3, 4],
];

const B = [
  [5, 6],
  [7, 8],
];

function addMatrices(A, B) {
  const m = A.length;
  const n = A[0].length;
  const matrix = createMatrix(m, n);

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      matrix[i][j] = A[i][j] + B[i][j];
    }
  }
  return matrix;
}
console.log(addMatrices(A, B));
