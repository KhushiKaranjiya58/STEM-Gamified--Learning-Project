import { onRequest } from 'firebase-functions/v2/https'
import logger from 'firebase-functions/logger'

export const ping = onRequest((req, res) => {
	logger.info('ping called')
	res.json({ ok: true, time: Date.now() })
})


