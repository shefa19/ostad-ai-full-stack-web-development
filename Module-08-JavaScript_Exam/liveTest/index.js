function findSmallest(arr) {
  let smallest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }
  return smallest;
}

let numbers = [11, 12, 13, 4, 5, 6, 7, 8, 9, 10];
let result = findSmallest(numbers);

console.log("The smallest number in the array is:", result);

function mergeArrays(arr1, arr2) {
  let newArray = [];
  newArray = arr1.concat(arr2);
  return newArray;
}

console.log(mergeArrays([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]
