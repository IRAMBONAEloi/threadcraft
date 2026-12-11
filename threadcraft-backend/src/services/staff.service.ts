import { prisma } from "../config/database";
import { hashPassword } from "../utils/password";
import { ConflictError, BadRequestError } from "../utils/errors";
import { isOwnerEmail } from "../utils/ownerEmails";



export async function createStaff(input: {email: string; firstName: string; lastName: string; password: string}) {
    const existingUser = await prisma.user.findUnique({
        where: { email: input.email },
    });

    if (existingUser) {
        throw new ConflictError('This email is reserved for the store owner.');
    }

    if(isOwnerEmail(input.email)) {
        throw new ConflictError('This email is reserved for the store owner.');
    }

    if(input.password.length < 8) {
        throw new BadRequestError('Password must be at least 8 characters')
    }


    const passwordHash = await hashPassword(input.password);

    const staff = await prisma.user.create({
        data: {
            email: input.email,
            firstName: input.firstName,
            lastName: input.lastName,
            passwordHash: passwordHash,
            role: 'STAFF',
            emailVerified: true,
        },
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            createdAt: true,
        },
    });

    return staff;
}



export async function getAllStaff() {
    return await prisma.user.findMany({
        where: { role: 'STAFF'},
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            createdAt: true,
        },
    });
}

export async function toggleStaffStatus(staffId: string, isActive: boolean) {
  return await prisma.user.update({
    where: { id: staffId, role: 'STAFF' },
    data: { 
      isActive,
      tokenVersion: { increment: 1 }
    },
    select: { id: true, firstName: true, lastName: true, isActive: true }
  });
}