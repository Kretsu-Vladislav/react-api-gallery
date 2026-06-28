/**
 * Функція для отримання списку фотографій з API Picsum
 * @param {number} page - Номер сторінки
 * @param {number} limit - Кількість елементів на сторінці
 */
export const fetchPhotos = async (page = 1, limit = 4) => {
  try {
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error("Не вдалося завантажити дані з сервера");
    }
    
    return await response.json();
  } catch (error) {
    console.error("Помилка при fetch запиті:", error);
    throw error;
  }
};