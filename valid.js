const chain = require("./chain");

const crypto = require("crypto");

function sha256(text) {
    return crypto.createHash("sha256")
        .update(text).digest("hex");
}

function isValid(chain) {
    for (let i = 1; i < chain.length; i++) {
        const b = chain[i];
        if (b.hash !== sha256(b.index + b.data + b.previousHash))
            return false;
        if (b.previousHash !== chain[i - 1].hash)
            return false;
    }
    return true;
}

console.log(isValid(chain));
chain[1].data = "Sita pays Ram 500";
console.log(isValid(chain));
