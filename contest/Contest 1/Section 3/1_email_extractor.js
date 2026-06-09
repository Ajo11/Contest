import fs from "fs";

fs.readFile("users.json", "utf-8", function(err, data) {
   

    const users = JSON.parse(data);
    const email = users.map(user=>user.email).join("\n");

    fs.writeFile("1_email.txt", email, "utf-8", function(err) {
        if (err) {
            console.error("Error writing", err);
            return;
        }
        console.log("File saved");
    });
});   