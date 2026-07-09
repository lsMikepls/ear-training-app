import { Request, Response } from 'express'
import * as authService from '../services/authService'

export const register = async (req: Request, res: Response): Promise<void> => {

    const email = req.body.email
    const password = req.body.password

    try {
        const token = await authService.register(email, password)
        res.status(201).json({ token })
    } catch (error) {
        console.log(error)
        res.status(400).json({ error: 'Registration failed' })
    }
    
}

export const login = async (req: Request, res: Response): Promise<void> => {

    const email = req.body.email
    const password = req.body.password

    try {
        const token = await authService.login(email, password)
        res.json({ token })
    } catch (error) {
        res.status(400).json({ error: 'Login failed' })
    }
}
