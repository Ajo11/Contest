let roles={
    admin:["read","write"],
    user:["read"],
    staff:["write"]
}

let checkrole="user";
let action="write";

if(roles[checkrole].includes(action))
{
    console.log("true");
}
else
{
    console.log("false");
}