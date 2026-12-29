function calculateAverage(marks) {
  if (!Array.isArray(marks) || marks.length === 0) {
    return 0;
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  return total / marks.length;
}

console.log(calculateAverage([80, 75, 90]).toFixed(2));
