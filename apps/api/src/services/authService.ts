import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const register = async (email: string, password: string): Promise<string> => {
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
        data : {
            email : email,
            password : hashedPassword
        }
    })
    
    const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET as string,
        { expiresIn: '7d' }
    )
    return token
}


export const login = async (email: string, password: string): Promise<string> => {
    const user = await prisma.user.findUnique({
        where : {email : email}
    })
    if (user == null) {
        throw new Error('User not found')
    }
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
        throw new Error('Password invalid')
    }
    const token = jwt.sign(
        {userId : user.id},
        process.env.JWT_SECRET as string,
        {expiresIn : '7d'}
    )
    return token
}