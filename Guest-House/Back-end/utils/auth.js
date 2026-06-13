import crypto from "crypto";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@guesthouse.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const AUTH_SECRET = process.env.AUTH_SECRET || "guest-house-secret-key";
const TOKEN_EXPIRES_IN_MS = 1000 * 60 * 60 * 12;

const createSignature = (payload) =>
  crypto.createHmac("sha256", AUTH_SECRET).update(payload).digest("hex");

export const validateAdminCredentials = (email, password) => {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
};

export const createAdminToken = () => {
  const payload = JSON.stringify({
    email: ADMIN_EMAIL,
    role: "admin",
    name: "Guest House Admin",
    exp: Date.now() + TOKEN_EXPIRES_IN_MS,
  });

  const encodedPayload = Buffer.from(payload).toString("base64url");
  const signature = createSignature(encodedPayload);

  return `${encodedPayload}.${signature}`;
};

export const createUserToken = ({ id, name, email }) => {
  const payload = JSON.stringify({
    id,
    name,
    email,
    role: "user",
    exp: Date.now() + TOKEN_EXPIRES_IN_MS,
  });

  const encodedPayload = Buffer.from(payload).toString("base64url");
  const signature = createSignature(encodedPayload);

  return `${encodedPayload}.${signature}`;
};

export const verifyAdminToken = (token) => {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = createSignature(encodedPayload);

  if (signature !== expectedSignature) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));

  if (payload.exp < Date.now() || payload.email !== ADMIN_EMAIL || payload.role !== "admin") {
    return null;
  }

  return payload;
};

export const verifyToken = (token) => {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = createSignature(encodedPayload);

  if (signature !== expectedSignature) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));

  if (payload.exp < Date.now()) {
    return null;
  }

  return payload;
};

export const hashPassword = (password) =>
  crypto.pbkdf2Sync(password, AUTH_SECRET, 10000, 64, "sha512").toString("hex");

export const verifyPassword = (password, passwordHash) =>
  hashPassword(password) === passwordHash;

export const getAdminProfile = () => ({
  email: ADMIN_EMAIL,
  role: "admin",
  name: "Guest House Admin",
});
