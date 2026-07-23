import jwt, { Secret, SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}


export function generateToken(payload: JwtPayload) {

  const options: SignOptions = {
    expiresIn: "7d",
  };

  return jwt.sign(
    payload,
    JWT_SECRET as Secret,
    options
  );

}


export function verifyToken(token: string) {

  return jwt.verify(
    token,
    JWT_SECRET as Secret
  ) as JwtPayload;

}