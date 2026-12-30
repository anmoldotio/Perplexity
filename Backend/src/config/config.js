require("dotenv").config();

if (!process.env.MONGODB_URI) {
  console.error("MONGODB URL  id not defined in the environment variable");
  process.exit(1);
}

if (!process.env.GOOGLE_CLIENT_ID) {
  console.error("GOOGLE_CLIENT_ID  id not defined in the environment variable");
  process.exit(1);
}

if (!process.env.GOOGLE_CLIENT_SECRET) {
  console.error("GOOGLE_SECRET  id not defined in the environment variable");
  process.exit(1);
}

if (!process.env.GOOGLE_USER) {
  console.error("GOOGLE_USER  id not defined in the environment variable");
  process.exit(1);
}

if (!process.env.GOOGLE_REFRESH_TOKEN) {
  console.error("GOOGLE_REFRESH  id not defined in the environment variable");
  process.exit(1);
}

const config = {
  PORT: process.env.PORT,
  MONGODB: process.env.MONGODB_URI,
  JWT: process.env.JWT_KEY,
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  clientUser: process.env.GOOGLE_USER,
  googleRefresh: process.env.GOOGLE_REFRESH_TOKEN,
};

module.exports = config;
