import fs from "fs";
import bcrypt from "bcrypt";

const saltRounds = 10;

async function SaveUser(Username, password) {
  const hashedPassword = await bcrypt.hash(password, saltRounds);

    console.log(hashedPassword);
    fs.writeFileSync("users.json", JSON.stringify({username: Username, Hpassword: hashedPassword}) );
}

SaveUser("admin", "1234")