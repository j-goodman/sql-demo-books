const fs = require('fs')
const path = require('path')
const dotenv = require('dotenv')
const Database = require('better-sqlite3')

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

const dbFilePath = process.env.SQLITE_DB_FILE || 'data/library.db'
const absoluteDbPath = path.resolve(process.cwd(), dbFilePath)
fs.mkdirSync(path.dirname(absoluteDbPath), { recursive: true })

const db = new Database(absoluteDbPath)

module.exports = { db, absoluteDbPath }
