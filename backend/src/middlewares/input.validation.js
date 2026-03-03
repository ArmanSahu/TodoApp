const { z } = require("zod");

const emailSchema = z.string().email();

const usernameSchema = z
  .string()
  .min(4, "Username should be at least 4 characters")
  .max(40, "Username should be at most 40 characters");

const passwordSchema = z
  .string()
  .min(7, "Password should be at least 7 characters")
  .max(15, "Password should be at most 15 characters")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).*$/,
    "Password must contain at least one uppercase, one lowercase, and one special character"
  );

const userSchema = z
  .object({
    email: emailSchema,
    username: usernameSchema,
    password: passwordSchema,
  })
  .strict(); 


function validateInput(req, res, next) {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid format",
      error: result.error.flatten(), 
    });
  }

  req.body = result.data; 
  next(); 
}

module.exports = validateInput;