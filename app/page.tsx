"use client";

import { motion } from "framer-motion";

export default function Home() {
  const handleClick = () => {
    alert("Свяжитесь со мной в Telegram: @ShweD2005");
  };

  return (
    <>
      {/* Hero секция с анимацией */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
      >
        <div className="text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Создаю сайты, которые работают
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Быстро. Качественно. С заботой о вашем бизнесе
          </p>
          <button
            onClick={handleClick}
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition"
          >
            Заказать сайт
          </button>
        </div>
      </motion.div>

      {/* Секция "Обо мне" (твой дизайн) */}
      <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Почему стоит работать со мной
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            Я создаю сайты, которые не просто красивые, а которые приносят
            клиентов. Использую современные технологии: Next.js, Tailwind CSS,
            TypeScript.
          </p>
          <p className="text-lg text-gray-600">
            Работаю быстро, чётко, сдаю в срок. Поддержка после сдачи — 14 дней
            бесплатно.
          </p>
        </div>
      </section>

      {/* Секция "Контакты" (твой дизайн, исправлен ник) */}
      <section className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Свяжитесь со мной
          </h2>
          <p className="text-lg text-gray-300 mb-2">
            Telegram: <span className="font-bold text-white">@ShweD2005</span>
          </p>
          <p className="text-lg text-gray-300">
            Email:{" "}
            <span className="font-bold text-white">danmastvfgjx@gmail.com</span>
          </p>
          <a
            href="https://t.me/ShweD2005"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Написать в Telegram
          </a>
        </div>
      </section>

      {/* Секция "Преимущества" (ТВОИ чёрные карточки с белым текстом) */}
      <section className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Почему выбирают меня
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Карточка 1 - чёрная */}
            <div className="bg-black rounded-xl p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Быстро</h3>
              <p className="text-gray-300">Сайт за 3-5 дней, без задержек</p>
            </div>
            {/* Карточка 2 - чёрная */}
            <div className="bg-black rounded-xl p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Доступно</h3>
              <p className="text-gray-300">
                Цены ниже рынка, гарантия качества
              </p>
            </div>
            {/* Карточка 3 - чёрная */}
            <div className="bg-black rounded-xl p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Поддержка</h3>
              <p className="text-gray-300">14 дней бесплатных доработок</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
