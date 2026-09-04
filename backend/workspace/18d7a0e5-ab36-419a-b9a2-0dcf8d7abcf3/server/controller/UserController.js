export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.json({ mess: "Enter all details" });
    }

    const sanitizedEmail = email.trim().toLowerCase();

    const existingUser = await userModel.findOne({ email: sanitizedEmail }).select("_id").lean();
    if (existingUser) {
      return res.json({ mess: "User Already Exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      name: name.trim(),
      email: sanitizedEmail,
      password: hashedPassword,
    });

    const token = CreateT(newUser._id);

    return res.json({
      status: "t",
      mess: "New User Created",
      newUser,
      token,
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ mess: "Internal Server Error" });
  }
};