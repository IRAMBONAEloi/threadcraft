const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const email = 'eloirambonabbg@gmail.com';
  const plainPassword = 'M@r1ene1';

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      role: true,
      emailVerified: true,
      passwordHash: true,
    },
  });

  console.log('USER ROW:');
  console.log(JSON.stringify(user, null, 2));

  if (!user) {
    console.log('No user found for that exact email.');
    return;
  }

  console.log('Hash prefix:', user.passwordHash ? user.passwordHash.slice(0, 7) : 'EMPTY');

  const match = await bcrypt.compare(plainPassword, user.passwordHash || '');
  console.log('Password matches hash:', match);

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});