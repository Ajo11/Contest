import fs from "fs";

fs.readFile("2_marks.json", "utf-8", function(err, data) {
    if (err) {
        console.log("Couldn't Read file");
        return;
    }

    const user = JSON.parse(data);

    let highest = 0;
    let lowest = 999;
    let sum = 0;

    for (let val in user) {
        if (user[val].marks > highest) {
            highest = user[val].marks;
        }

        if (user[val].marks < lowest) {
            lowest = user[val].marks;
        }

        sum += user[val].marks;
    }

    let average = sum / user.length;

   let report = "";

    report += "Highest: " + highest + "\n";
    report += "Lowest: " + lowest + "\n";
    report += "Average: " + average;
   


    fs.writeFile("2_report.txt", report, "utf-8", function(err) {
        if (err) {
            console.error("Error writing", err);
            return;
        }

        console.log("Report written successfully");
    });
});