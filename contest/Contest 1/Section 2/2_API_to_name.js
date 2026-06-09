let input=[
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

let output=[
    { [input[0].id]: input[0].name },
    { [input[1].id]: input[1].name }
];
console.log(output);