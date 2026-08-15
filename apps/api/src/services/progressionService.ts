import { PrismaClient, Progression } from '@prisma/client'

export type ChordInput = {
  romanNumeral: string
  position: number
  inversion?: string
}

const prisma = new PrismaClient()

export const getAll = async (userId: string): Promise<Progression[]> => {
    const progressions = await prisma.progression.findMany({
        where : {userId : userId},
        include: { chords: true }
    })
    return progressions
}

export const create = async (name: string, key: string, chords: ChordInput[], userId: string) => {
    const progression = await prisma.progression.create({
        data : {
            userId : userId,
            name : name,
            key : key,
            chords : {
                create : chords
            }
        },
        include :  { chords : true }
    })
    return progression
}

export const getOne = async (progressionId: string) => {
    const progression = await prisma.progression.findUnique({
        where : { id : progressionId},
        include : { chords : true }
    })
    if (progression == null) {
        throw new Error(`Progression ${progressionId} not found`)
    }
    return progression
}

export const update = async (progressionId: string, name?: string, key?: string, chords?: ChordInput[]): Promise<Progression> => {
    const progression = await prisma.progression.findUnique({
        where : { id : progressionId},
        include : { chords : true }
    })
    if (progression == null) {
        throw new Error(`Progression ${progressionId} not found`)
    }
    const updatedProgression = await prisma.progression.update({
        where : { id : progressionId},
        data : {
            ...(name && { name }),
            ...(key && { key }),
            ...(chords && { 
                chords : {
                    deleteMany : {},
                    create : chords
                }
             })
        },
        include : { chords : true }
    })
    return updatedProgression
    
}

export const remove = async (progressionId: string): Promise<void> => {
    const progression = await prisma.progression.findUnique({
        where : { id : progressionId},
    })
    if (progression == null) {
        throw new Error(`Progression ${progressionId} not found`)
    }
    await prisma.progression.delete({
        where : { id : progressionId}
    })
}
