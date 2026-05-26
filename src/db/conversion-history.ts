// import * as SQLite from 'expo-sqlite';

// const db_name = "conversion_history.db";
// let db: SQLite.SQLiteDatabase | null = null;
// let dbinitPromise: Promise<SQLite.SQLiteDatabase> | null = null;

// export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
//   if (db) {
//     return db;
//   }

//   if (!dbinitPromise) {
//     dbinitPromise = SQLite.openDatabaseAsync(db_name);
//   }

//   db = await dbinitPromise;
//   return db;
// };

// let initialized = false;

// export const initializeDatabase = async () => {
//     if (initialized) return;

//     const database = await getDatabase();

//     await database.execAsync(`
//         CREATE TABLE IF NOT EXISTS conversion_history (
//             id INTEGER PRIMARY KEY AUTOINCREMENT,
//             original_text TEXT NOT NULL,
//             converted_text TEXT NOT NULL,
//             target_language TEXT NOT NULL,
//             timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
//         );
//     `);
//     initialized = true;
// }

// export const upsertConversionHistory = async (
//     originalText: string,
//     convertedText: any,
//     target_language: string,
// ) => {
//     const database = await getDatabase();
//     await database.runAsync(
//         `
//         INSERT OR REPLACE INTO conversion_history (orginal_text, converted_text, target_language)
//         VALUES (?, ?, ?);
//         `,[
//             originalText,
//             convertedText,
//             target_language
//         ]
//     )
// }

// export const getConversionHistory = async (): Promise<Array<{
//     id: number;
//     original_text: string;
//     converted_text: string;
//     target_language: string;
//     timestamp: string;
// }>> => {
//     const database = await getDatabase();
//     const result = await database.getAllAsync<{
//     id: number;
//     original_text: string;
//     converted_text: string;
//     target_language: string;
//     timestamp: string;
//     }>(`
//         SELECT * FROM conversion_history ORDER BY timestamp DESC;
//     `);
//     return result;
// };

import { DB_NAME } from '@/constants/config';
import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;
let dbInitPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDatabase = async ():Promise<SQLite.SQLiteDatabase> =>{
    if(db) return db;
    if(!dbInitPromise){
        dbInitPromise = SQLite.openDatabaseAsync(DB_NAME).then(database=>{
            db = database;
            return database;
        })
    }
    return dbInitPromise
}

let initialized = false
export const initDatabase = async()=>{
    if(initialized)return;
    const database = await getDatabase()
    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS conversion_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            original_text TEXT,
            converted_text TEXT,
            target_lang TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    initialized = true
}

export const upsertConversionHistory = async (original_text:string,converted_text:any,target_language:string) =>{
    const database = await getDatabase();
    await database.runAsync(
        `
            INSERT INTO conversion_history (original_text, converted_text, target_lang) VALUES(?, ?, ?);
        `,
        [
            original_text,
            converted_text,
            target_language
        ]
    )
}

export const getConversionHistory = async (lang:string) =>{
    const database = await getDatabase()
    const result = database.getAllAsync(
        `SELECT * FROM conversion_history WHERE target_lang=${lang} ORDER BY timestamp DESC`
    )
    return result;
}

export const getLangConvertedHistory = async ()=>{
    const database = await getDatabase()
    return database.getAllAsync(
        `SELECT target_lang FROM conversion_history GROUP BY target_lang`
    )
}