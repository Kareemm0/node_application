const prisma = require('../prisma');

async function findByemail(email) {
    return await prisma.user.findUnique({
        where: { email },
    });
}

async function createUser(email , name , passwordHash ) {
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
