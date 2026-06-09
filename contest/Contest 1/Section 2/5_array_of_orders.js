let input=[{ id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }];

let output={};

for(let i=0;i<input.length;i++)
{
    if(output[input[i].category])
    {
        output[input[i].category]+=input[i].price;
    }
    else
    {
        output[input[i].category] = input[i].price;
    }
}

console.log(output);