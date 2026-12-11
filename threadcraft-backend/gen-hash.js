const bcrypt = require('bcryptjs');

const password = 'M@r1ene1';

bcrypt.hash(password, 10).then((hash) => {
  console.log('PASSWORD:', password);
  console.log('HASH:', hash);
  bcrypt.compare(password, hash).then((ok) => console.log('SELF-CHECK:', ok));
});