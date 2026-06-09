let input=[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
];
let output = [];

for (let i = 0; i < input.length; i++) {
    let found = false;

    for (let j = 0; j < output.length; j++) {
        if (input[i].id === output[j].id) {
            found = true;
            break;
        }
    }

    if (!found) {
        output.push(input[i]);
    }
}

console.log(output);