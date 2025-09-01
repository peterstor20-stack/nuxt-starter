function sumArray(numbers) {
    if (!Array.isArray(numbers)) {
        throw new Error('Input must be an array');
    }
    return numbers.reduce((sum, num) => {
        if (typeof num !== 'number') {
            throw new Error('All elements must be numbers');
        }
        return sum + num;
    }, 0);
}

// Example usage:
const numbers = [1, 2, 3, 4, 5];
console.log(sumArray(numbers)); // Output: 15