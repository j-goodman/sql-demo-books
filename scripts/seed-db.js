const { runSqlFile } = require('./run-sql')
const { db } = require('./db')

const main = async () => {
  await runSqlFile('sql/seed.sql')
  db.close()
}

main().catch((error) => {
  console.error('Failed to seed database')
  console.error(error)
  process.exit(1)
})
