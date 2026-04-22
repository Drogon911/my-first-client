"use client";

export default function Home() {
  const handleClick = () => {
    alert("Свяжитесь со мной в Telegram: @ShweetD2005");
  };

  return (
    <>
      {/* Hero секция */}
      <main className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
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
      </main>

      {/* Секция "Обо мне" */}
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
      {/* Секция "Обо мне" */}
      <section>...</section>

      {/* Секция "Контакты" */}
      <section className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="max-w-2xl text-center">
          <h2 className="text-4xl font-bold text-amber-50 mb-6">
            Свяжитесь со мной
          </h2>
          <p className="text-lg text-amber-50 mb-8">
            Telegram: <span className="font-bold">@ShweetD2005</span>
          </p>
          <p className="text-lg text-amber-50">
            Email: <span className="font-bold">danmastvfgjx@gmail.com</span>
          </p>
        </div>
      </section>
      <a
        href="https://t.me/ShweD2005"
        target="_blank"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
      >
        Написать в Telegram
      </a>
      {/* Секция "Преимущества" */}
      <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="max-w-6xl text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Почему выбирают меня
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black p-6 rounded-xl">
              <h3 className="text-4xl text-amber-50 font-bold mb-2">Быстро</h3>
              <p className="text-amber-50">Сайт за 3-5 дней, без задержек</p>
            </div>
            <div className="bg-black p-6 rounded-xl">
              <h3 className="text-4xl text-amber-50 font-bold mb-2">
                Доступно
              </h3>
              <p className="text-amber-50">
                Цены ниже рынка, гарантия качества
              </p>
            </div>
            <div className="bg-black p-6 rounded-xl">
              <h3 className="text-4xl text-amber-50 font-bold mb-2">
                Поддержка
              </h3>
              <p className="text-amber-50">14 дней бесплатных доработок</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
