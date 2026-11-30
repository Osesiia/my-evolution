import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header>
    <h2>✦ Моя саморегуляция</h2>
  </header>

  <main>
    <h1>Мой путь развития 💜</h1>
    <p>Каждый маленький шаг приближает меня к цели.</p>

    <section class="cards">
      <article class="card">
        <span>💻</span>
        <h2>Программирование</h2>
        <p>Мои навыки и проекты</p>
      </article>

      <article class="card">
        <span>🧠</span>
        <h2>Психология</h2>
        <p>Изучение себя и мозга</p>
      </article>

      <article class="card">
        <span>🎨</span>
        <h2>Увлечения</h2>
        <p>Творчество и вдохновение</p>
      </article>

      <article class="card">
        <span>📖</span>
        <h2>Дневник</h2>
        <p>Мои мысли и достижения</p>
      </article>
    </section>

    <footer>
      Не начинай заново. Продолжай с того места,
      где остановилась.
    </footer>
  </main>
`;