import * as authService from '../../services/authService'



jest.mock('bcrypt', () => ({
    hash : jest.fn().mockResolvedValue('mock-password'),
    compare : jest.fn().mockResolvedValue(true)
}))

jest.mock('jsonwebtoken', () => ({
    sign : jest.fn().mockReturnValue('mock-token-string')
}))

jest.mock('@prisma/client', () => ({
    PrismaClient : jest.fn().mockImplementation(() => ({
        user : {
            create : jest.fn().mockResolvedValue({
                id: 'mock-user-id',
                email: 'mock-email',
                password: 'mock-hashed-password',
                createdAt: new Date()
            }),
            findUnique : jest.fn().mockResolvedValue({
                id: 'mock-user-id',
                email: 'mock-email',
                password: 'mock-hashed-password',
                createdAt: new Date()
            }),
        }
    }))
}))

describe('authService', () => {
    test('Register returns token', async () => {
        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'
        const token = await authService.register(mockEmail, mockPassword)
        
        const bcrypt = require('bcrypt')
        const jwt = require('jsonwebtoken')

        expect(token).toEqual('mock-token-string')
        expect(bcrypt.hash).toHaveBeenCalledWith(mockPassword, 10)
        expect(jwt.sign).toHaveBeenCalled()
})

    test('Login returns token', async () => {
        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'
        const token = await authService.login(mockEmail, mockPassword)

        const bcrypt = require('bcrypt')
        const jwt = require('jsonwebtoken')
        
        expect(token).toEqual('mock-token-string')
        expect(bcrypt.compare).toHaveBeenCalledWith(mockPassword, 'mock-hashed-password')
        expect(jwt.sign).toHaveBeenCalled()
    })
})
