import * as progressionService from '../../services/progressionService'
import { ChordInput } from '../../services/progressionService'

var mockFindUnique: jest.Mock

jest.mock('@prisma/client', () => {
  mockFindUnique = jest.fn().mockResolvedValue({
    id: 'mock-id',
    name: 'mock-name',
    key: 'C',
    userId: 'mock-user-id',
    chords: [],
    createdAt: new Date()
  })

  return {
    PrismaClient: jest.fn().mockImplementation(() => ({
      progression: {
        create: jest.fn().mockResolvedValue({
          id: 'mock-id',
          name: 'mock-name',
          key: 'C',
          userId: 'mock-user-id',
          chords: [],
          createdAt: new Date()
        }),
        findMany: jest.fn().mockResolvedValue([
          { id: 'mock-id', name: 'mock-name', key: 'C', userId: 'mock-user-id', createdAt: new Date() }
        ]),
        findUnique: mockFindUnique,
        update: jest.fn().mockResolvedValue({
          id: 'mock-id',
          name: 'updated-name',
          key: 'G',
          userId: 'mock-user-id',
          createdAt: new Date()
        }),
        delete: jest.fn().mockResolvedValue({})
      }
    }))
  }
})

describe('progressionService', () => {

  test('create: returns a progression', async () => {
        const name = 'mock-name'
        const key = 'C'
        const chords: ChordInput[] = []
        const userId = 'userId'
        
        const progression = await progressionService.create(name, key, chords, userId)

        expect(progression).toBeDefined()
        expect(progression.id).toEqual('mock-id')
        expect(progression.key).toEqual('C')
        expect(progression.name).toEqual('mock-name')
  })

  test('getAll: returns array of progressions', async () => {
    const userId = 'mock-user-id'
   
    const progressions = await progressionService.getAll(userId)

    expect(progressions).toBeDefined()
    expect(progressions).toHaveLength(1)
    expect(progressions[0].key).toEqual('C')
  })

  test('getOne: returns a progression by id', async () => {
    const progressionId = 'mock-progression-id'
    
    const progression = await progressionService.getOne(progressionId)

    expect(progression).toBeDefined()
    expect(progression.id).toEqual('mock-id')
  })

  test('getOne: throws if progression not found', async () => {
    mockFindUnique.mockResolvedValueOnce(null)
    await expect(progressionService.getOne('fake-id')).rejects.toThrow()
  })

  test('update: returns updated progression', async () => {
    const progressionId = 'mock-progression-id'
    const name = 'updated-name'
    const key = 'G'
    
    const progression = await progressionService.update(progressionId, name, key)

    expect(progression).toBeDefined()
    expect(progression.name).toEqual('updated-name')
    expect(progression.key).toEqual('G')
  })

  test('remove: resolves without error', async () => {
    const progressionId = 'mock-progression-id'
    await expect(progressionService.remove(progressionId)).resolves.not.toThrow()
  })
})
