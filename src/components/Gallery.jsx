import React, { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";

const Gallery = () => {
  // Зчитуємо початкову сторінку з localStorage, якщо вона там є, інакше починаємо з 1
  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem("gallery_current_page");
    return savedPage ? parseInt(savedPage, 10) : 1;
  });
  
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const limit = 4; // Завдання: виводити по 4 картинки

  // Слідкуємо за зміною сторінки page. Кожен раз, як вона змінюється — робимо новий запит
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPhotos(page, limit);
        setPhotos(data);
        // Записуємо поточну сторінку в пам'ять браузера
        localStorage.setItem("gallery_current_page", page);
      } catch (err) {
        setError("Помилка завантаження фотографій. Спробуйте ще раз.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [page]); // useEffect спрацьовує при зміні змінної page

  // Функції для гортання сторінок
  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1)); // Заборона сторінки < 1

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Керуюча панель з пагінацією */}
      <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-8 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Динамічна API Галерея</h2>
          <p className="text-sm text-slate-500">Поточна сторінка: <span className="font-semibold text-indigo-600">{page}</span></p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={handlePrev}
            disabled={page <= 1 || loading}
            className="px-5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
          >
            ⬅️ Попередні
          </button>
          
          <span className="font-mono font-bold text-slate-700 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-lg text-sm">
            Стр. {page}
          </span>
          
          <button
            onClick={handleNext}
            disabled={loading}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-950 disabled:opacity-50 text-white font-semibold rounded-xl text-sm transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
          >
            Наступні ➡️
          </button>
        </div>
      </div>

      {/* Повідомлення про помилку */}
      {error && (
        <div className="p-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-center font-medium mb-6">
          {error}
        </div>
      )}

      {/* Етап завантаження (Лоадер) */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          {/* Гарний CSS-анімаційний спінер */}
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 font-medium animate-pulse">Отримання свіжих фото з сервера...</p>
        </div>
      ) : (
        /* Сітка з фотографіями */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div 
              key={photo.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md group"
            >
              {/* Контейнер картинки */}
              <div className="overflow-hidden bg-slate-100 h-48 relative">
                <img
                  src={photo.download_url}
                  alt={`Автор: ${photo.author}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              
              {/* Підпис автора */}
              <div className="p-4 flex-grow flex flex-col justify-between bg-white">
                <div>
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block mb-1">Автор фото</span>
                  <p className="text-slate-700 font-bold text-sm truncate" title={photo.author}>
                    {photo.author}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 font-mono">
                  ID: {photo.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;