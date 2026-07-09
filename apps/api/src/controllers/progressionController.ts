import { Request, Response } from 'express'
import * as progressionService from '../services/progressionService'

export const getAll = async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id as string
    try {
        const progressions = await progressionService.getAll(userId)
        res.status(200).json({ progressions })
    } catch (error) {
        res.status(400).json({ error: `Getting progressions for user ${userId} failed` })
    }
    
}

export const create = async (req: Request, res: Response): Promise<void> => {
    try {
        const name = req.body.name
        const key = req.body.key
        const chords = req.body.chords
        const userId = req.user?.id as string
        const progression = await progressionService.create(name, key, chords, userId)
        res.status(201).json({ progression })
    } catch (error) {
        res.status(400).json({ error: `Creating progression failed` })
    }
   
}

export const getOne = async (req: Request, res: Response) => {

    try {
        const progressionId = req.params.id
        const progression = await progressionService.getOne(progressionId)
        res.status(200).json({ progression })
    } catch (error) {
        res.status(400).json({ error: `Progression not found` })
    }
    
}

export const update = async (req: Request, res: Response) => {
    try {
        const progressionId = req.params.id
        const name = req.body.name
        const key = req.body.key
        const chords = req.body.chords
        const progression = await progressionService.update(progressionId, name, key, chords)
        res.status(200).json({ progression })
    } catch (error) {
        res.status(400).json({ error: `Updating progression failed` })
    }
}

export const remove = async (req: Request, res: Response) => {
    try {
        const progressionId = req.params.id
        await progressionService.remove(progressionId)
        res.sendStatus(204)
    } catch (error) {
        res.status(400).json({ error: `Deleting progression failed` })
    }
}

