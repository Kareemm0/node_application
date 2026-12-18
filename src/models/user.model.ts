const prisma = require('../prisma');

async function findByemail(email : string) {
    return await prisma.user.findUnique({
        where: { email },
    });
}

async function createUser(email : string, name : string, passwordHash : string) {
    return await prisma.user.create({
        data: {
            email,
            name,
            passwordHash
        },
    });
}

module.exports = {
    findByemail,
    createUser
};
