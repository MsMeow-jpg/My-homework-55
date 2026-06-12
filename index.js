import { writeFile, readFile, unlink } from "fs/promises";

console.log("#55. JavaScript homework example file");

/*
 * #1
 *
 * Технічне завдання для розробки функції "writeFileAsync"
 *
 * Задача:
 * Розробити функцію для асинхронного запису даних у файл,
 * використовуючи асинхронні API Node.js.
 *
 */

async function writeFileAsync(filename, content) {
  try {
    await writeFile(filename, content, "utf8");

    console.log("Файл успішно записано");
  } catch (error) {
    console.error("Помилка при записі файлу:", error);

    throw error;
  }
}

/*
 *
 * #2
 *
 * Технічне завдання для розробки функції "readFileAsync"
 *
 * Задача:
 * Розробити функцію для асинхронного читання вмісту файлу,
 * яка використовує Node.js API.
 *
 */

async function readFileAsync(filename) {
  try {
    const content = await readFile(filename, "utf8");

    console.log("Файл успішно прочитано:", content);

    return content;
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error("Файл не існує:", filename);
    } else {
      console.error("Помилка при читанні файлу:", error);
    }

    throw error;
  }
}

/*
 *
 * #3
 *
 * Технічне завдання для розробки функції "deleteFileAsync"
 *
 * Задача:
 * Розробити функцію, яка забезпечує асинхронне видалення файлу,
 * використовуючи функції з модуля `fs/promises` у Node.js.
 *
 */

async function deleteFileAsync(filename) {
  try {
    await unlink(filename);

    console.log("Файл успішно видалено");
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error("Файл не існує:", filename);
    } else {
      console.error("Помилка при видаленні файлу:", error);
    }

    throw error;
  }
}

/*
 *
 * Test zone
 *
 * Цей блок потрібен тільки для перевірки роботи функцій.
 * Він створює файл, читає його, а потім видаляє.
 *
 */

console.log("\n--- File system test zone ---");

try {
  await writeFileAsync("example.txt", "Привіт, це тестовий файл!");

  const content = await readFileAsync("example.txt");
  console.log("Прочитаний вміст:", content);

  await deleteFileAsync("example.txt");
} catch (error) {
  console.error("Помилка у test zone:", error.message);
}

/*
 *
 * Export functions
 *
 */

export { writeFileAsync, readFileAsync, deleteFileAsync };