import request from 'supertest'
import app from '../../index'
import '../../tests/setup'



describe('Auth router', () => {
    
    test('authRegister: Registers one user, returns 201 and token', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        const response = await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })
        
        expect(response.status).toBe(201)
        expect(response.body.token).toBeDefined()
    })

    test('authRegister: Attempts to register existing user, returns 400', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })
        
        const response = await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })
        expect(response.status).toBe(400)
        expect(response.body.token).toBeUndefined()
    })

    test('authLogin: Logs in a user successfully, returns 200 and token', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        const response = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })
        
        expect(response.status).toBe(200)
        expect(response.body.token).toBeDefined()
    })

    test('authLogin: Logs in a user without previously being registered, returns 400', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        const response = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })
        
        expect(response.status).toBe(400)
        expect(response.body.token).toBeUndefined()
    })
})
