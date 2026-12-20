function workingOffice(input) {
    let time = Number(input.shift());
    let day = input.shift();

    switch (day) {
        case "Monday":
        case "Tuesday":
        case "Wednesday":
        case "Thursday":
        case "Friday":
        case "Saturday":
            if (time >= 10 && time <= 18) {
                console.log("open");
            }
            else {
                console.log("closed");
            }
            break;
        default:
            console.log("closed");
            break;
    }
}

workingOffice(["11", "Monday"])
workingOffice(["19", "Friday"])
workingOffice(["14", "Wednesday"])
workingOffice(["11", "Sunday"])