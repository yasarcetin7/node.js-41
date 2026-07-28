import { Router } from 'express';

const router = Router();

// Try to require the users routes; fall back to an empty router if the module is missing
let userRoutesV2: Router;
try {
	// use require to avoid static TS import errors when the file is absent
	// eslint-disable-next-line @typescript-eslint/no-var-requires
	const mod = require('../resources/users/routes-v2');
	userRoutesV2 = (mod && mod.default) || mod;
} catch {
	userRoutesV2 = Router();
}

// /v2/users adresine gelen istekleri userRoutesV2'ye yönlendir
router.use('/users', userRoutesV2);

export default router;