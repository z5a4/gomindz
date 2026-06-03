import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  avatar: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Note {
  id: string;
  projectId?: string;
  title: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Completed';
  createdAt?: string;
  updatedAt?: string;
}

const globalForMySQL = globalThis as unknown as { mysqlPool: mysql.Pool | null };

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set.');
}

let pool: mysql.Pool;

if (globalForMySQL.mysqlPool) {
  pool = globalForMySQL.mysqlPool;
} else {
  pool = mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 10 });
  if (process.env.NODE_ENV !== 'production') globalForMySQL.mysqlPool = pool;

  (async () => {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(255) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          role VARCHAR(50) DEFAULT 'User',
          avatar VARCHAR(255),
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      const [userRows]: any = await pool.query('SELECT COUNT(*) as count FROM users');
      if (userRows[0].count === 0) {
        const hashed = await bcrypt.hash('password123', 10);
        await pool.query(
          'INSERT INTO users (id, name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?, ?)',
          ['user-admin-1', 'Felix Admin', 'admin@slothui.com', hashed, 'Administrator', 'Felix']
        );
      }

      await pool.query(`
        CREATE TABLE IF NOT EXISTS projects (
          id VARCHAR(255) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          description TEXT,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS notes (
          id VARCHAR(255) PRIMARY KEY,
          projectId VARCHAR(255),
          title VARCHAR(255) NOT NULL,
          description TEXT,
          status VARCHAR(50) NOT NULL,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      const [projectRows]: any = await pool.query('SELECT COUNT(*) as count FROM projects');
      if (projectRows[0].count === 0) {
        await pool.query(
          'INSERT INTO projects (id, name, description) VALUES (?, ?, ?)',
          ['default-project-id', 'Project PlanetX', 'Default project']
        );
      }

      await pool.query(
        "UPDATE notes SET projectId = 'default-project-id' WHERE projectId IS NULL OR projectId = ''"
      );
    } catch (err) {
      console.error('DB init error:', err);
    }
  })();
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  const result = rows as User[];
  return result[0] ?? null;
}

export async function getUserById(id: string): Promise<User | null> {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  const result = rows as User[];
  return result[0] ?? null;
}

export async function getProjects(): Promise<Project[]> {
  const [rows] = await pool.query('SELECT * FROM projects ORDER BY createdAt DESC');
  return rows as Project[];
}

export async function getProject(id: string): Promise<Project | null> {
  const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
  const result = rows as Project[];
  return result[0] ?? null;
}

export async function createProject(project: Project): Promise<Project> {
  const now = new Date();
  await pool.query(
    'INSERT INTO projects (id, name, description, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)',
    [project.id, project.name, project.description || '', now, now]
  );
  return { ...project, createdAt: now.toISOString(), updatedAt: now.toISOString() };
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  const setClauses: string[] = [];
  const values: any[] = [];

  if (updates.name) { setClauses.push('name = ?'); values.push(updates.name); }
  if (updates.description !== undefined) { setClauses.push('description = ?'); values.push(updates.description); }
  setClauses.push('updatedAt = ?');
  values.push(new Date(), id);

  await pool.query(`UPDATE projects SET ${setClauses.join(', ')} WHERE id = ?`, values);
  return getProject(id);
}

export async function deleteProject(id: string): Promise<boolean> {
  await pool.query('DELETE FROM notes WHERE projectId = ?', [id]);
  const [result]: any = await pool.query('DELETE FROM projects WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

export async function getNotes(projectId?: string): Promise<Note[]> {
  const query = projectId
    ? 'SELECT * FROM notes WHERE projectId = ? ORDER BY createdAt DESC'
    : 'SELECT * FROM notes ORDER BY createdAt DESC';
  const params = projectId ? [projectId] : [];
  const [rows] = await pool.query(query, params);
  return rows as Note[];
}

export async function createNote(note: Note): Promise<Note> {
  const now = new Date();
  await pool.query(
    'INSERT INTO notes (id, projectId, title, description, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [note.id, note.projectId || 'default-project-id', note.title, note.description, note.status, now, now]
  );
  return { ...note, createdAt: now.toISOString(), updatedAt: now.toISOString() };
}

export async function updateNote(id: string, updates: Partial<Note>): Promise<Note | null> {
  const setClauses: string[] = [];
  const values: any[] = [];

  if (updates.title) { setClauses.push('title = ?'); values.push(updates.title); }
  if (updates.description !== undefined) { setClauses.push('description = ?'); values.push(updates.description); }
  if (updates.status) { setClauses.push('status = ?'); values.push(updates.status); }
  if (updates.projectId) { setClauses.push('projectId = ?'); values.push(updates.projectId); }
  setClauses.push('updatedAt = ?');
  values.push(new Date(), id);

  await pool.query(`UPDATE notes SET ${setClauses.join(', ')} WHERE id = ?`, values);
  const [rows] = await pool.query('SELECT * FROM notes WHERE id = ?', [id]);
  const result = rows as Note[];
  return result[0] ?? null;
}

export async function deleteNote(id: string): Promise<boolean> {
  const [result]: any = await pool.query('DELETE FROM notes WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
