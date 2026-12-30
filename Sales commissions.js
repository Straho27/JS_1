function salesCommissions(input) {
    let town = input[0];
    let sales = Number(input[1]);
    let commissions = 0;

    if (town == "Sofia") {
        if (sales >= 0 && sales <= 500) {
            commissions = sales * 0.05;
        }
        else if (sales > 500 && sales <= 1000) {
            commissions = sales * 0.07;
        }
        else if (sales > 1000 && sales <= 10000) {
            commissions = sales * 0.08;
        }
        else if (sales > 10000) {
            commissions = sales * 0.12;
        }
        else {
            console.log("ERROR!");
        }

        if (commissions != 0) {
            console.log(commissions.toFixed(2));
        }
    }
    else if (town == "Varna") {
        if (sales >= 0 && sales <= 500) {
            commissions = sales * 0.045;
        }
        else if (sales > 500 && sales <= 1000) {
            commissions = sales * 0.075;
        }
        else if (sales > 1000 && sales <= 10000) {
            commissions = sales * 0.10;
        }
        else if (sales > 10000) {
            commissions = sales * 0.13;
        }
        else {
            console.log("ERROR!");
        }

        if (commissions != 0) {
            console.log(commissions.toFixed(2));
        }
    }
    else if (town == "Plovdiv") {
        if (sales >= 0 && sales <= 500) {
            commissions = sales * 0.055;
        }
        else if (sales > 500 && sales <= 1000) {
            commissions = sales * 0.08;
        }
        else if (sales > 1000 && sales <= 10000) {
            commissions = sales * 0.12;
        }
        else if (sales > 10000) {
            commissions = sales * 0.145;
        }
        else {
            console.log("ERROR!");
        }

        if (commissions != 0) {
            console.log(commissions.toFixed(2));
        }
    }
    else {
        console.log("ERROR!");
    }
}

salesCommissions(["Sofia", "1500"])
salesCommissions(["Plovdiv", "499.99"])
salesCommissions(["Montana", "4122"])
salesCommissions(["Varna", "-50"])