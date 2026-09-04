import jwt from "jsonwebtoken";

const CreateT = (t) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not defined");
  }

  return jwt.sign({ t }, secret, { algorithm: "HS256" });
};

export default CreateT;