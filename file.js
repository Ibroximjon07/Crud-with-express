import { join } from 'path';
import { readFile , writeFile } from 'fs/promises';

const userPath = join(process.cwd() , '/src/data/students.json');

export async function getData() {
    const students = await readFile(userPath , 'utf-8');
    return JSON.parse(students);
};

export async function addData(data) {
    await writeFile(userPath , JSON.stringify(data , null , 2));
};