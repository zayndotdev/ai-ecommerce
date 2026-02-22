import pkg from "pg";
const { Client } = pkg;

const database = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

database
  .connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch((err) => {
    console.error("Database connection error", err.message);
    process.exit(1);
  });

export default database;
