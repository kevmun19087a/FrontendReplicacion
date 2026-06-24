import mysql from 'mysql2';

const connection = mysql.createConnection({
  host: "contenedor-maestro",
  user: "root",
  password: "password",
  database: "autosdb"
});

export default connection;