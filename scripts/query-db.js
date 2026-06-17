const fs = require('fs/promises')
const path = require('path')
const { db } = require('./db')

const stripLeadingLineComments = (sql) => sql.replace(/^(\s*--.*\n)+/g, '')

const normalizeStatementForTypeCheck = (sql) => stripLeadingLineComments(sql).trim()

const isSelectStatement = (sql) => /^(select|with)\b/i.test(normalizeStatementForTypeCheck(sql))

const splitSqlStatements = (sql) =>
  sql
    .split(';')
    .map((statement) => statement.trim())
    .filter(Boolean)

const resolveSqlFilePath = async (relativePath) => {
  const directPath = path.resolve(process.cwd(), relativePath)

  try {
    await fs.access(directPath)
    return directPath
  } catch {
    // Fall through to sql/filename convenience lookup.
  }

  const hasDirectory = relativePath.includes('/') || relativePath.includes('\\')
  if (hasDirectory) {
    throw new Error(`SQL file not found: ${relativePath}`)
  }

  const sqlFolderPath = path.resolve(process.cwd(), 'sql', relativePath)
  try {
    await fs.access(sqlFolderPath)
    return sqlFolderPath
  } catch {
    throw new Error(
      `SQL file not found: ${relativePath}. Try a path like sql/${relativePath}`
    )
  }
}

const main = async () => {
  const relativePath = process.argv[2] || 'sql/queries.sql'
  const absolutePath = await resolveSqlFilePath(relativePath)
  const sql = await fs.readFile(absolutePath, 'utf8')
  const statements = splitSqlStatements(sql)

  if (statements.length === 0) {
    console.log(`No SQL statements found in ${relativePath}`)
    db.close()
    return
  }

  statements.forEach((statement, index) => {
    const number = index + 1

    if (isSelectStatement(statement)) {
      const rows = db.prepare(statement).all()
      console.log(`\n[${number}] SELECT returned ${rows.length} row(s)`)
      console.table(rows)
      return
    }

    const result = db.prepare(statement).run()
    console.log(
      `\n[${number}] Statement executed (changes: ${result.changes}, lastInsertRowid: ${result.lastInsertRowid || 'n/a'})`
    )
  })

  db.close()
}

main().catch((error) => {
  console.error('Failed to run SQL queries')
  console.error(error)
  db.close()
  process.exit(1)
})
