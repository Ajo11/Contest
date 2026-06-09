let input=[10, 25, 8, 99, 67];

let secondLargest=0;
let largest=0;

for(let i=0;i<input.length;i++)
{
    if(input[i]>largest)
    {
        secondLargest=largest;
        largest=input[i];
    }
    else if(input[i]>secondLargest)
    {
        secondLargest=input[i];
    }
}
console.log(secondLargest);