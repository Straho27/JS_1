function invalidNumber(input) {
    let number = Number(input.shift());

    if (number >= 100 && number <= 200 || number == 0) {
        console.log("Correct!");
    }
    else {
        console.log("Invalid number");
    }
}

invalidNumber(["75"])
invalidNumber(["150"])
invalidNumber(["241"])
invalidNumber(["0"])