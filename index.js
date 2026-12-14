function isPrime(number) {
  if (!Number.isInteger(number) || number < 2) return false;
  if (number < 4) return true;
  if (number % 2 === 0) return false;
  for (let i = 3; i * i <= number; i += 2) {
    if (number % i === 0) return false;
  }
  return true;
}

module.exports = { isPrime };
