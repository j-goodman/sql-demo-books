const { db, absoluteDbPath } = require('./db')

const main = async () => {
  db.exec('DROP TABLE IF EXISTS books')
  console.log('Dropped table: books')
  db.close()
  console.log(`SQLite database file: ${absoluteDbPath}`)
}

main().catch((error) => {
  console.error('Failed to reset database')
  console.error(error)
  process.exit(1)
})
