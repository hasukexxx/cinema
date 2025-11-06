// src/pages/admin/LoginPage.jsx
import React, { useState } from 'react';
import '../../styles/admin.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Пока отправляем на тот же эндпоинт, что и в оригинале
    try {
      const response = await fetch('http://f0769682.xsph.ru/authorization.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
        },
        body: new URLSearchParams({
          email: email,
          password: password,
        }).toString(),
      });

      if (response.ok) {
        // Успешная авторизация — можно перенаправить в админку
        window.location.href = '/admin';
      } else {
        // Обработка ошибки (можно показать сообщение)
        alert('Неверный email или пароль');
      }
    } catch (error) {
      console.error('Ошибка авторизации:', error);
      alert('Не удалось подключиться к серверу');
    }
  };

  return (
    <main>
      <section className="login">
        <header className="login__header">
          <h2 className="login__title">Авторизация</h2>
        </header>
        <div className="login__wrapper">
          <form className="login__form" onSubmit={handleSubmit}>
            <label className="login__label" htmlFor="email">
              E-mail
              <input
                className="login__input"
                id="email"
                type="email"
                placeholder="example@domain.xyz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="login__label" htmlFor="pwd">
              Пароль
              <input
                className="login__input"
                id="pwd"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <div className="text-center">
              <input
                type="submit"
                value="Авторизоваться"
                className="login__button"
              />
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}