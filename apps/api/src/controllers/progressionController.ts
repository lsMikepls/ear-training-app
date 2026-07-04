import { Request, Response } from 'express'

export const getAll = (req: Request, res: Response) => {
    res.json({getAll: 'getAll called'})
}

export const create = (req: Request, res: Response) => {
    res.json({create: 'create called'})
}

export const getOne = (req: Request, res: Response) => {
    res.json({getOne: 'getOne called', userId: req.params.id})
}

export const update = (req: Request, res: Response) => {
    res.json({update: 'update called', userId: req.params.id})
}

export const remove = (req: Request, res: Response) => {
    res.json({remove: 'remove called', userId: req.params.id})
}

