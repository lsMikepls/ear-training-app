import { Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'

export {}


declare global {
  namespace Express {
    interface Request {
      user?: { id: string }
    }
  }
}


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization
    const token = authHeader?.split(' ')[1]

    if (!token) {
        res.status(401).json({ error: 'No token provided' })
        return
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string }
        req.user = { id: payload.userId }
        next()
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' })
    }
}
