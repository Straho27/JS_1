function numberInterval(input) {
    let number = Number(input.shift());

    if (number >= - 100 && number <= 100 && number !== 0) {
        console.log("Yes");
    }
    else {
        console.log("No");
    }
}

numberInterval(["-25"])
numberInterval(["0"])
numberInterval(["25"])