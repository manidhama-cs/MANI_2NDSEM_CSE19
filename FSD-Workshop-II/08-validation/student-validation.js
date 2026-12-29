function validateStudent(input) {
  const errors = [];

  if (!input || typeof input !== "object") {
    return ["A student object is required"];
  }

  if (typeof input.name !== "string" || input.name.trim().length < 2) {
    errors.push("Name must contain at least two characters");
  }

  const rollNo = Number(input.rollNo);
  if (!Number.isInteger(rollNo) || rollNo <= 0) {
    errors.push("Roll number must be a positive integer");
  }

  return errors;
}

const sample = { name: "Meera", rollNo: 102 };
console.log(validateStudent(sample));
