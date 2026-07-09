import express from 'express'
import { getAll, create, getOne, update, remove } from '../controllers/progressionController'
import { authMiddleware } from '../middleware/authMiddleware'

const router = express.Router()

router.use(authMiddleware)
router.get('/', getAll)
router.post('/', create)
router.get('/:id', getOne)
router.patch('/:id', update)
router.delete('/:id', remove)


export default router