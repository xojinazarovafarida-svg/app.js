
// console.log(countPositivesSumNegatives([1, 2, 3, -1, -2, -3]));

function countPositivesSumNegatives(input) {
  if (input === null || input.length === 0) {
    return [];
  }

  let positiveCount = 0;
  let negativeSum = 0;

  for (let i = 0; i < input.length; i++) {
    if (input[i] > 0) {
      positiveCount++;
    } else if (input[i] < 0) {
      negativeSum += input[i];
    }
  }

  return [positiveCount, negativeSum];
}
return [positiveCount, negativeSum];
}
countPositivesSumNegatives(1,2,3,-1,-2,-3);
