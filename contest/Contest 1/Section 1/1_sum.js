let input=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]];
let sum=0;
let output=[];

for(let i=0;i<input.length;i++)
{    sum=0;
    for(let j=0;j<input[i].length;j++)
    {
        if(sum<0)sum=0;
        else{
        sum+=input[i][j];
        }
    }
    output.push(sum);
}
console.log(output);