import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import pg from "pg";

const connectionString =
  process.env.DATABASE_URL ?? "postgresql://build:build@localhost:5432/build";

const pool = new pg.Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@aurexadvisors.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "change-me";
  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: {
      email,
      passwordHash,
      name: "Aurex Admin",
      role: "ADMIN",
    },
  });

  const existing = await prisma.insightPost.findUnique({
    where: { slug: "long-term-value-in-complex-markets" },
  });

  if (!existing) {
    await prisma.insightPost.create({
      data: {
        slug: "long-term-value-in-complex-markets",
        titleEn: "Long-term value in complex markets",
        excerptEn:
          "Why durable advisory relationships matter more than transactional outcomes.",
        contentEn: [
          "<p>In complex commercial environments, the most valuable advisory work is rarely the loudest. It is the careful alignment of interests, the patience to structure durable partnerships, and the discipline to prioritise long-term value over short-term optics.</p>",
          "<p>At Aurex Advisors, we approach each engagement with independence, discretion and a clear focus on commercially viable outcomes that endure.</p>",
        ].join(""),
        published: true,
        publishedAt: new Date(),
        authorId: admin.id,
      },
    });
  }

  console.log(`Seeded admin ${email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
