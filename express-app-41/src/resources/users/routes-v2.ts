import { Router } from 'express'
import userControllerV2 from './controller-v2'

const router = Router()

router.route('/').post(userControllerV2.createUserV2)

export default router