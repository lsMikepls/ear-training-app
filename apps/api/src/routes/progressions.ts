import express from 'express'
import { getAll, create, getOne, update, remove } from '../controllers/progressionController'

const router = express.Router()

router.get('/', getAll)
router.post('/', create)
router.get('/:id', getOne)
router.patch('/:id', update)
router.delete('/:id', remove)


export default router