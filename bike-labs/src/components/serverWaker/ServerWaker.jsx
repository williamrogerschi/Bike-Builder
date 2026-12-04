import { useEffect, useState } from 'react'
import { BASE_URL } from '../../global'

// The backend is on Render's free tier, which sleeps after 15 min idle and
// takes ~30-60s to wake. Ping it on load; if it's slow, explain instead of
// letting the app look broken.
const ServerWaker = () => {
	const [status, setStatus] = useState('checking') // checking | waking | up | down

	useEffect(() => {
		let done = false
		const slow = setTimeout(() => { if (!done) setStatus('waking') }, 1500)
		const giveUp = new AbortController()
		const kill = setTimeout(() => giveUp.abort(), 90000)

		fetch(BASE_URL, { signal: giveUp.signal })
			.then((res) => { if (!res.ok) throw new Error(res.status); setStatus('up') })
			.catch(() => setStatus('down'))
			.finally(() => { done = true; clearTimeout(slow); clearTimeout(kill) })

		return () => { clearTimeout(slow); clearTimeout(kill); giveUp.abort() }
	}, [])

	if (status !== 'waking' && status !== 'down') return null

	return (
		<div style={{
			position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 2000,
			background: 'rgb(33,37,41)', color: 'rgb(233,229,221)', padding: '10px 18px',
			borderRadius: 999, fontSize: 14, boxShadow: '0 4px 14px rgba(0,0,0,.25)', maxWidth: '90vw', textAlign: 'center',
		}}>
			{status === 'waking'
				? 'Waking up the server (free hosting naps when idle). Give it about 30 seconds…'
				: 'Server isn’t responding right now. Try refreshing in a minute.'}
		</div>
	)
}

export default ServerWaker
