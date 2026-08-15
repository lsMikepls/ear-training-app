import request from 'supertest'
import app from '../../index'
import { ChordInput } from '../../services/progressionService'
import '../../tests/setup'



describe('Progression Router', () => {
    test('create: Create one progression, returns 201 and created progression', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        // register user
        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        // login user
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })

        const token = loginResponse.body.token

        const name = 'first-progression'
        const key = 'D'
        const chords: ChordInput[] = []

        // create progression
        const response = await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name, key, chords })

        expect(response.status).toBe(201)
        expect(response.body.progression.key).toEqual('D')
        expect(response.body.progression.name).toEqual('first-progression')
        expect(response.body.progression.chords).toHaveLength(0)
    })
    
    test('getOne: Get one progression, returns 200 and one progression', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        // register user
        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        // login user
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })

        const token = loginResponse.body.token

        const name = 'first-progression'
        const key = 'D'
        const chords: ChordInput[] = []

        // create progression
        const createResponse = await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name, key, chords })

        const id = createResponse.body.progression.id

        // get progression
        const response = await request(app)
            .get(`/api/progressions/${id}`)
            .set('Authorization', `Bearer ${token}`)


        expect(response.status).toBe(200)
        expect(response.body.progression.key).toEqual('D')
        expect(response.body.progression.name).toEqual('first-progression')
        expect(response.body.progression.chords).toHaveLength(0)
    })

    test('getall: Gets all progressions, returns 200 and list of length 2 progressions', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })

        const token = loginResponse.body.token
    

        const name = 'first-progression'
        const key = 'D'
        const chords: ChordInput[] = []
        // create first progression
        await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name, key, chords })
        

        const name_two = 'second-progression'
        const key_two = 'E'
        const chord: ChordInput = { romanNumeral: 'V', position: 1, inversion: '6/5'}
        const chords_two: ChordInput[] = [chord]
        // create second progression
        await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: name_two, key: key_two, chords: chords_two })


        const response = await request(app)
            .get('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)


        expect(response.status).toBe(200)
        expect(response.body.progressions).toHaveLength(2)
        expect(response.body.progressions[0].key).toEqual('D')
        expect(response.body.progressions[0].name).toEqual('first-progression')
        expect(response.body.progressions[0].chords).toHaveLength(0)
        expect(response.body.progressions[1].key).toEqual('E')
        expect(response.body.progressions[1].name).toEqual('second-progression')
        expect(response.body.progressions[1].chords).toHaveLength(1)
        expect(response.body.progressions[1].chords[0].romanNumeral).toEqual('V')
        expect(response.body.progressions[1].chords[0].position).toEqual(1)
        expect(response.body.progressions[1].chords[0].inversion).toEqual('6/5')
    })

    test('update: Create one progression then update it, returns 200 and updated progression', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        // register user
        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        // login user
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })

        const token = loginResponse.body.token

        const name = 'first-progression'
        const key = 'D'
        const chords: ChordInput[] = []

        // create progression
        const createResponse = await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name, key, chords })
        
        expect(createResponse.body.progression.name).toEqual('first-progression')
        expect(createResponse.body.progression.chords).toHaveLength(0)

        const id = createResponse.body.progression.id

        const updatedName = 'updated-progression'
        const updatedKey = 'E'
        const chord: ChordInput = { romanNumeral: 'ii', position: 4, inversion: '4/3'}
        const updatedChords: ChordInput[] = [chord]

        // update progression
        const response = await request(app)
            .patch(`/api/progressions/${id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ name: updatedName, key: updatedKey, chords: updatedChords })


        expect(response.status).toBe(200)
        expect(response.body.progression.key).toEqual('E')
        expect(response.body.progression.name).toEqual('updated-progression')
        expect(response.body.progression.chords).toHaveLength(1)
        expect(response.body.progression.chords[0].romanNumeral).toEqual('ii')
        expect(response.body.progression.chords[0].position).toEqual(4)
        expect(response.body.progression.chords[0].inversion).toEqual('4/3')
    })

    test('delete: Create one progression, get it then delete it, returns 200 and updated progression', async () => {

        const mockEmail = 'mock-email'
        const mockPassword = 'mock-password'

        // register user
        await request(app)
            .post('/api/auth/register')
            .send({ email : mockEmail, password : mockPassword })

        // login user
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({ email : mockEmail, password : mockPassword })

        const token = loginResponse.body.token

        const name = 'first-progression'
        const key = 'D'
        const chords: ChordInput[] = []

        // create progression
        const createResponse = await request(app)
            .post('/api/progressions/')
            .set('Authorization', `Bearer ${token}`)
            .send({ name, key, chords })

        const id = createResponse.body.progression.id

        // get progression
        const getOneResponse = await request(app)
            .get(`/api/progressions/${id}`)
            .set('Authorization', `Bearer ${token}`)
        
        // ensure progression exists
        expect(getOneResponse.status).toBe(200)
        expect(getOneResponse.body.progression.key).toEqual('D')
        expect(getOneResponse.body.progression.name).toEqual('first-progression')
        expect(getOneResponse.body.progression.chords).toHaveLength(0)

        const deltionResponse = await request(app)
            .delete(`/api/progressions/${id}`)
            .set('Authorization', `Bearer ${token}`)


        expect(deltionResponse.status).toBe(204)

        // call getOne again after deletion
        const getOneAfterDeletionResponse = await request(app)
            .get(`/api/progressions/${id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(getOneAfterDeletionResponse.status).toBe(400)
        expect(getOneAfterDeletionResponse.body.progression).toBeUndefined()
    })
})
