let input=[
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];

let sum1=0;
let sum2=0

for(let i=0;i<input.length;i++)
{
    if(input[i].user=='A')
    {
        sum1+=input[i].amount;
    }
    else
    {
        sum2+=input[i].amount;
    }
}

let output=[
    { "A": sum1 },
    { "B": sum2 }
];
console.log(output);
