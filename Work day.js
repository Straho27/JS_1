function wordDay(input) {
    let day = input[0];

    switch (day) {
        case "Monday":
        case "Tuesday":
        case "Wednesday":
        case "Thursday":
        case "Friday":
            console.log("Working day!");
            break;

        case "Saturday":
        case "Sunday":
            console.log("Holiday!");
            break;

        default:
            console.log("ERROR!");
            break;
    }
}

wordDay(["Monday"])
wordDay(["Sunday"])
wordDay(["April"])