
import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [sent, setSent] = useState(false);

  const services = [
    { number: '01', title: 'Конструкции металлические', short: 'КМ', text: 'Разработка проектной документации металлических конструкций.' },
    { number: '02', title: 'Конструкции металлические детализированные', short: 'КМД', text: 'Деталировка металлоконструкций для изготовления и монтажа.' },
    { number: '03', title: 'Конструкции железобетонные', short: 'КЖ', text: 'Расчёт и проектирование железобетонных конструкций.' },
    { number: '04', title: 'Архитектурные решения', short: 'АР', text: 'Архитектурная концепция, планировки и рабочая документация.' }
  ];

  const advantages = [
    ['01', 'Инженерная точность', 'Проектируем с учётом нормативов, нагрузок и особенностей объекта.'],
    ['02', 'Комплексный подход', 'Ведём проект от исходных данных до готовой документации.'],
    ['03', 'Практический опыт', 'Учитываем реальные условия строительства и монтажа.'],
    ['04', 'Понятные сроки', 'Согласовываем этапы и придерживаемся договорённостей.'],
    ['05', 'Внимание к деталям', 'Проверяем узлы, соединения и взаимосвязи разделов.'],
    ['06', 'Работа на результат', 'Создаём документацию, удобную для дальнейшей реализации.']
  ];

  const reviews = [
    ['01', 'ООО «СтройКомплект»', 'Работа выполнена профессионально. Все необходимые разделы документации подготовлены в согласованные сроки.'],
    ['02', 'ООО «ПромСтрой»', 'Отметим внимательное отношение к деталям и оперативное взаимодействие на всех этапах проекта.'],
    ['03', 'Частный заказчик', 'Получили понятную проектную документацию и ответы на все технические вопросы.'],
    ['04', 'Строительная компания', 'Хорошая коммуникация, грамотные решения и ответственное отношение к поставленным задачам.'],
    ['05', 'ООО «ИнвестПроект»', 'Сотрудничество оставило положительное впечатление. Планируем обращаться повторно.'],
    ['06', 'Технический заказчик', 'Все замечания были проработаны, документация подготовлена аккуратно и последовательно.']
  ];

  const questions = [
    ['С какими объектами вы работаете?', 'Работаем с промышленными, общественными, коммерческими и другими типами объектов.'],
    ['Можно заказать только один раздел?', 'Да. Можно заказать отдельный раздел: КМ, КМД, КЖ или АР.'],
    ['Какие исходные данные нужны?', 'Состав исходных данных зависит от задачи. Обычно необходимы техническое задание, архитектурные материалы и данные об объекте.'],
    ['Работаете ли вы с объектами за пределами Красноярска?', 'Возможность работы с объектом в другом регионе обсуждается индивидуально.'],
    ['Как рассчитывается стоимость?', 'Стоимость зависит от типа объекта, объёма документации, сложности и сроков выполнения.']
  ];

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="site">

      <header className="header">
        <a className="logo" href="#home">
          <span className="logo-mark">Л.</span>
          <span className="logo-text">ЛИНИЯ<small>ПРОЕКТНОЕ БЮРО</small></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Закрыть' : 'Меню'}
        </button>

        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>О бюро</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Услуги</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Проекты</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Отзывы</a>
          <a href="#contacts" onClick={() => setMenuOpen(false)}>Контакты</a>
        </nav>

        <a className="header-contact" href="#contacts">Обсудить проект ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span></span> ИНЖЕНЕРНОЕ ПРОЕКТИРОВАНИЕ · КРАСНОЯРСК</div>
            <h1>Создаём основу<br />для <em>больших</em><br />решений.</h1>
            <p className="hero-description">
              Проектное бюро полного цикла. Разрабатываем
              конструктивные и архитектурные решения
              для объектов различного назначения.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contacts">Обсудить проект <span>↗</span></a>
              <a className="text-link" href="#services">Наши направления ↓</a>
            </div>
            <div className="hero-note">КМ / КМД / КЖ / АР</div>
          </div>

          <div className="hero-visual">
            <div className="drawing-label">FIG. 01 / STRUCTURAL STUDY</div>
            <div className="drawing">
              <div className="drawing-building">
                <div className="building-roof"></div>
                <div className="building-floor floor-one"></div>
                <div className="building-floor floor-two"></div>
                <div className="building-floor floor-three"></div>
                <div className="building-columns"></div>
              </div>
              <div className="drawing-line line-one"></div>
              <div className="drawing-line line-two"></div>
              <span className="drawing-point point-one"></span>
              <span className="drawing-point point-two"></span>
              <span className="drawing-coord">55°59' N<br />92°52' E</span>
            </div>
            <div className="drawing-caption">АРХИТЕКТУРА / КОНСТРУКЦИЯ / ТОЧНОСТЬ</div>
          </div>
          <div className="hero-bottom"><span>01 — 04</span><span>ПРОЕКТИРУЕМ БУДУЩЕЕ</span><span>КРАСНОЯРСК, РОССИЯ</span></div>
        </section>

        <section className="intro section" id="about">
          <div className="section-label">01 / О БЮРО</div>
          <div className="intro-content">
            <h2>Проектирование —<br />это <em>больше,</em> чем чертежи.</h2>
            <div className="intro-text">
              <p>Мы — инженерное проектное бюро, которое объединяет архитектурное мышление и техническую точность.</p>
              <p>Наша задача — находить рациональные решения, создавать понятную проектную документацию и помогать воплощать идеи в реальные объекты.</p>
              <a className="text-link" href="#contacts">Расскажите о своей задаче ↗</a>
            </div>
          </div>
        </section>

        <section className="advantages section">
          <div className="section-label">02 / НАШ ПОДХОД</div>
          <div className="advantages-grid">
            {advantages.map(item => (
              <article className="advantage" key={item[0]}>
                <span className="item-number">{item[0]} /</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-label">03 / НАПРАВЛЕНИЯ</div>
          <div className="section-heading">
            <h2>Что мы <em>проектируем</em></h2>
            <p>Четыре направления работы.<br />Единый подход к качеству.</p>
          </div>
          <div className="services-list">
            {services.map(service => (
              <a className="service-row" href="#contacts" key={service.short}>
                <span className="service-number">{service.number}</span>
                <span className="service-code">{service.short}</span>
                <span className="service-info"><strong>{service.title}</strong><small>{service.text}</small></span>
                <span className="service-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="process section">
          <div className="section-label">04 / ЭТАПЫ РАБОТЫ</div>
          <div className="section-heading">
            <h2>От задачи<br />до <em>результата.</em></h2>
            <p>Понятный процесс и прозрачное<br />взаимодействие на каждом этапе.</p>
          </div>
          <div className="process-grid">
            <article><span>01</span><h3>Знакомство</h3><p>Изучаем задачу, исходные данные и цели проекта.</p></article>
            <article><span>02</span><h3>Предложение</h3><p>Определяем состав работ, сроки и стоимость.</p></article>
            <article><span>03</span><h3>Проектирование</h3><p>Разрабатываем и согласовываем проектные решения.</p></article>
            <article><span>04</span><h3>Результат</h3><p>Передаём готовую документацию заказчику.</p></article>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-label">05 / ТИПЫ ОБЪЕКТОВ</div>
          <div className="section-heading">
            <h2>Разные задачи.<br /><em>Общий стандарт.</em></h2>
            <p>Подбираем инженерные решения<br />под особенности каждого объекта.</p>
          </div>
          <div className="projects-grid">
            <article className="project-card project-large">
              <div className="project-art art-one"><span>01</span><div className="art-shape"></div></div>
              <div className="project-meta"><span>01 / ПРОМЫШЛЕННОСТЬ</span><span>↗</span></div>
              <h3>Промышленные здания</h3>
            </article>
            <article className="project-card">
              <div className="project-art art-two"><span>02</span><div className="art-shape"></div></div>
              <div className="project-meta"><span>02 / КОММЕРЦИЯ</span><span>↗</span></div>
              <h3>Коммерческие объекты</h3>
            </article>
            <article className="project-card">
              <div className="project-art art-three"><span>03</span><div className="art-shape"></div></div>
              <div className="project-meta"><span>03 / ОБЩЕСТВЕННЫЕ</span><span>↗</span></div>
              <h3>Общественные здания</h3>
            </article>
          </div>
          <p className="projects-note">Изображения и примеры объектов можно будет заменить на реальные проекты бюро.</p>
        </section>

        <section className="reviews section" id="reviews">
          <div className="section-label">06 / ОТЗЫВЫ</div>
          <div className="section-heading">
            <h2>Нас рекомендуют.</h2>
            <p>Доверие строится на качестве работы<br />и надёжном взаимодействии.</p>
          </div>
          <div className="reviews-grid">
            {reviews.slice(0, showAllReviews ? 6 : 3).map(review => (
              <article className="review" key={review[0]}>
                <span>{review[0]} / ОТЗЫВ</span>
                <p>«{review[2]}»</p>
                <strong>{review[1]}</strong>
              </article>
            ))}
          </div>
          <button className="outline-button" onClick={() => setShowAllReviews(!showAllReviews)}>
            {showAllReviews ? 'Свернуть отзывы −' : 'Показать ещё отзывы +'}
          </button>
          <p className="projects-note">Отзывы приведены как демонстрационные примеры. Перед публикацией замените их на реальные.</p>
        </section>

        <section className="faq section">
          <div className="section-label">07 / ВОПРОСЫ И ОТВЕТЫ</div>
          <div className="section-heading">
            <h2>Всё, что важно<br />знать <em>заранее.</em></h2>
          </div>
          <div className="faq-list">
            {questions.map((question, index) => (
              <details className="faq-item" key={index}>
                <summary><span>0{index + 1}</span>{question[0]}<b>+</b></summary>
                <p>{question[1]}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact section" id="contacts">
          <div className="section-label">08 / СВЯЗАТЬСЯ С НАМИ</div>
          <div className="contact-grid">
            <div>
              <h2>Есть задача?<br /><em>Давайте обсудим.</em></h2>
              <p>Расскажите о вашем проекте. Мы свяжемся с вами и обсудим возможные решения.</p>
              <div className="contact-details">
                <span>КРАСНОЯРСК, РОССИЯ</span>
                <a href="mailto:info@example.ru">info@example.ru ↗</a>
                <small>Замените демонстрационные контакты на реальные.</small>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>ВАШЕ ИМЯ<input type="text" name="name" placeholder="Как к вам обращаться?" required /></label>
              <label>ТЕЛЕФОН ИЛИ EMAIL<input type="text" name="contact" placeholder="+7 ___ ___-__-__" required /></label>
              <label>РАССКАЖИТЕ О ПРОЕКТЕ<textarea name="message" rows="4" placeholder="Тип объекта, задача, сроки..."></textarea></label>
              <button className="button button-dark" type="submit">Отправить заявку <span>↗</span></button>
              {sent && <p className="form-message">Это демонстрационная форма. Для приёма реальных заявок её нужно подключить к почте или серверу.</p>}
              <small>Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home"><span className="logo-mark">Л.</span><span className="logo-text">ЛИНИЯ<small>ПРОЕКТНОЕ БЮРО</small></span></a>
        <span>КМ / КМД / КЖ / АР</span>
        <a href="#home">НАВЕРХ ↑</a>
        <small>© 2026 ЛИНИЯ. ПРОЕКТНОЕ БЮРО.</small>
      </footer>

    </div>
  );
}

export default App;
