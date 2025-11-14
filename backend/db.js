// backend/db.js
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "rtc_chat",
  password: "Prajwal@0303",
  port: 5432,
});

export default pool;
