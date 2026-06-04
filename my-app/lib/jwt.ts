// createToken()
// verifyToken()

import jwt from "jsonwebtoken";

const secretKey ="hello123$1234567654323456/23456gfhgdfghvh";
export function createToken(id : number , name : string , email : string) {
    return jwt.sign(
        {id , name , email},
        secretKey,
        {expiresIn: "1h"}
    );
}
export function verifyToken(token: string) {
    return jwt.verify(token,secretKey);
}

