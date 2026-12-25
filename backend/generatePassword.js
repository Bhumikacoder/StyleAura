
const bcrypt = require("bcryptjs");

const password = "bsehgal1234";

const generateHash = async () => {
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(password, salt);

    console.log("Generated Hash:", hash);

    const isMatch = await bcrypt.compare(password, hash);
    console.log("Password Match:", isMatch);
};

generateHash();
