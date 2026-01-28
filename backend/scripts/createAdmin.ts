import prisma from "../src/lib/prisma";
import { hashPassword } from "../src/lib/password";

const createAdmin = async () => {
  const email = process.argv[2] || "admin@example.com";
  const password = process.argv[3] || "admin123";
  const fullName = process.argv[4] || "Admin User";

  try {
    // Check if user already exists
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // Create user
      const passwordHash = await hashPassword(password);
      user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          fullName,
          isVerified: true,
          isActive: true,
          emailVerifiedAt: new Date(),
        },
      });
      console.log(`✅ Created user: ${email}`);
    } else {
      console.log(`ℹ️  User already exists: ${email}`);
    }

    // Check if admin record exists
    const existingAdmin = await prisma.adminUser.findUnique({
      where: { userId: user.id },
    });

    if (!existingAdmin) {
      // Create admin user
      await prisma.adminUser.create({
        data: {
          userId: user.id,
          role: "super_admin",
          permissions: {
            users: ["read", "write", "delete"],
            content: ["read", "write", "delete"],
            courses: ["read", "write", "delete"],
            analytics: ["read"],
          },
          isActive: true,
        },
      });
      console.log(`✅ Created admin user: ${email}`);
      console.log(`   Role: super_admin`);
    } else {
      console.log(`ℹ️  Admin user already exists for: ${email}`);
    }

    console.log(`\n📝 Login Credentials:`);
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`\n🔗 Access admin features at:`);
    console.log(`   http://localhost:8080/admin/content`);
    console.log(`   http://localhost:8080/admin/questions`);
    console.log(`   http://localhost:8080/admin/mock-exams/builder`);
    console.log(`   http://localhost:8080/admin/courses/wizard`);
  } catch (error: any) {
    console.error("❌ Error creating admin user:", error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

createAdmin();
