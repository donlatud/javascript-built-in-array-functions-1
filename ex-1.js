let words = ["hello", "world"];

function getWordLengths(words) {
  // Start coding here

  return words.map((element) => element.length)

}

const result = getWordLengths(words);

console.log(result); // Output: [5, 5]
