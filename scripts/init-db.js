const { runSqlFile } = require('./run-sql')
const { db, absoluteDbPath } = require('./db')

const main = async () => {
  await runSqlFile('sql/schema.sql')
  db.close()
  console.log(`SQLite database ready: ${absoluteDbPath}`)
}

main().catch((error) => {
  console.error('Failed to initialize database schema')
  console.error(error)
  process.exit(1)
})
