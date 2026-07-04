import { Request, Response } from 'express'

export const register = (req: Request, res: Response) => {
    res.json({register: 'register called'})
}

export const login = (req: Request, res: Response) => {
    res.json({login: 'login called'})
}
