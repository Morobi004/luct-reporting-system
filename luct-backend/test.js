// test.js
const connection = require('./db');

// Query all users
connection.query('SELECT * FROM users', (err, results) => {
  if (err) throw err;
  console.log(results);
  connection.end(); // close the connection when done
});
