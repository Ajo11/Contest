/*input
{
  en: { hello: "Hello", bye: "Goodbye" },
  fr: { hello: "Bonjour", bye: "Au revoir" },
  es: { hello: "Hola" }
}*/
/*output
{
  hello: { en: "Hello", fr: "Bonjour", es: "Hola" },
  bye: { en: "Goodbye", fr: "Au revoir" }
}*/

let input={
  en: { hello: "Hello", bye: "Goodbye" },
  fr: { hello: "Bonjour", bye: "Au revoir" },
  es: { hello: "Hola" }
};

let output={};

for(let lang in input)
{
    for(let key in input[lang])
    {
        if(!output[key])
        {
            output[key]={};
        }
        output[key][lang]=input[lang][key];
    }
}

console.log(output);