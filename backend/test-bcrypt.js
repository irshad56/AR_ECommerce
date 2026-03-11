const bcrypt = require('bcryptjs');

async function test() {
  const password = 'testpass123';
  const hash = await bcrypt.hash(password, 10);
  console.log('Generated hash:', hash);
  
  const match = await bcrypt.compare(password, hash);
  console.log('Match with generated:', match);
  
  const storedHash = '$2a$10$YAcebsfT6k1F2OhHIis0SuVbI.NXmpG0hfHDrhJJYMaYQvvh4x3a.';
  const storedMatch = await bcrypt.compare(password, storedHash);
  console.log('Match with stored:', storedMatch);
  
  process.exit();
}

test().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
