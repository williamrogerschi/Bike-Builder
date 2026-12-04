const mongoose = require('mongoose')
const dns = require('node:dns')

// mongodb+srv:// needs an SRV DNS lookup, and Node on Windows often gets that refused
// by home routers/ISP DNS (querySrv ECONNREFUSED). Public resolvers answer it fine.
dns.setServers(['1.1.1.1', '8.8.8.8'])

// Connection string comes from the MONGODB_URI env var:
// locally from .env (see .env.example), on Render from the service's Environment tab.
// Never hardcode it here: this repo is public.
const connectDB = async () => {
  // forgiving about paste mistakes: stray spaces/newlines, quotes, or a copied "MONGODB_URI=" prefix
  const uri = (process.env.MONGODB_URI || '')
    .trim()
    .replace(/^MONGODB_URI\s*=\s*/, '')
    .replace(/^['"]|['"]$/g, '')
    .trim()
  if (!uri) throw new Error('MONGODB_URI is not set (add it to .env locally, or to Render env vars)')
  console.log('MONGODB_URI starts with:', JSON.stringify(uri.slice(0, 14))) // scheme only, no password

  try {
    await mongoose.connect(uri, { dbName: 'bikeDatabase' })
    console.log('Successfully connected to MongoDB.')
    return mongoose.connection
  } catch (error) {
    console.error('Connection error', error.message)
    throw error
  }
}

module.exports = connectDB
