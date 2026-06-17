const fs = require('fs/promises')
const path = require('path')
const { db } = require('./db')

const runSqlFile = async (relativePath) => {
  const absolutePath = path.resolve(process.cwd(), relativePath)
  const sql = await fs.readFile(absolutePath, 'utf8')

  try {
    db.exec('BEGIN')
    db.exec(sql)
    db.exec('COMMIT')
    console.log(`Ran SQL file: ${relativePath}`)
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}

module.exports = { runSqlFile }
