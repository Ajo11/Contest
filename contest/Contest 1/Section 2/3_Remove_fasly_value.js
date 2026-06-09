let input={ a: 0, b: null, c: "hello", d: undefined, e: 5 };
let output={};
for(let val in input)
{
    if(input[val])  
    {
        output[val]=input[val];
    }
}
console.log(output);