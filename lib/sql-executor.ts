import initSqlJs, { Database } from 'sql.js';
import { SampleData, QueryResult, Table } from '@/types';

let SQL: any = null;

async function initSQL() {
  if (!SQL) {
    SQL = await initSqlJs({
      locateFile: (file) => `https://sql.js.org/dist/${file}`
    });
  }
  return SQL;
}

export async function executeQuery(
  query: string,
  sampleData: SampleData
): Promise<QueryResult> {
  try {
    const SQL = await initSQL();
    const db = new SQL.Database();

    // Create tables and insert sample data
    for (const table of sampleData.tables) {
      createTable(db, table);
      insertData(db, table);
    }

    // Execute the user's query
    const results = db.exec(query);

    db.close();

    if (results.length === 0) {
      return {
        columns: [],
        rows: [],
      };
    }

    const result = results[0];
    return {
      columns: result.columns,
      rows: result.values,
    };
  } catch (error: any) {
    return {
      columns: [],
      rows: [],
      error: error.message || 'Query execution failed',
    };
  }
}

function createTable(db: Database, table: Table): void {
  const columnDefs = table.columns
    .map((col) => `${col.name} ${col.type}`)
    .join(', ');

  const createTableSQL = `CREATE TABLE ${table.name} (${columnDefs});`;
  db.run(createTableSQL);
}

function insertData(db: Database, table: Table): void {
  for (const row of table.rows) {
    const columns = Object.keys(row).join(', ');
    const values = Object.values(row)
      .map((val) => {
        if (typeof val === 'string') {
          return `'${val.replace(/'/g, "''")}'`;
        }
        return val;
      })
      .join(', ');

    const insertSQL = `INSERT INTO ${table.name} (${columns}) VALUES (${values});`;
    db.run(insertSQL);
  }
}

export function normalizeQuery(query: string): string {
  return query
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/;\s*$/, '');
}

export function compareResults(result1: QueryResult, result2: QueryResult): boolean {
  // Check if both have errors
  if (result1.error || result2.error) {
    return false;
  }

  // Check column count
  if (result1.columns.length !== result2.columns.length) {
    return false;
  }

  // Check row count
  if (result1.rows.length !== result2.rows.length) {
    return false;
  }

  // Check column names (case-insensitive)
  const cols1 = result1.columns.map((c) => c.toLowerCase()).sort();
  const cols2 = result2.columns.map((c) => c.toLowerCase()).sort();

  for (let i = 0; i < cols1.length; i++) {
    if (cols1[i] !== cols2[i]) {
      return false;
    }
  }

  // Check row data
  for (let i = 0; i < result1.rows.length; i++) {
    const row1 = result1.rows[i];
    const row2 = result2.rows[i];

    for (let j = 0; j < row1.length; j++) {
      if (row1[j] !== row2[j]) {
        return false;
      }
    }
  }

  return true;
}
