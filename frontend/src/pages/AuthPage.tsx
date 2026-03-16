import React from 'react';
import { useNavigate } from 'react-router-dom';

import { login, register } from '@api/auth.api';

export const AuthPage: React.FC = () => {
  const [isRegister, setIsRegister] = React.useState<boolean>(true);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const [registerForm, setRegisterForm] = React.useState({
    name: '',
    email: '',
    login: '',
    phone: '',
    password: '',
  });

  const [loginForm, setLoginForm] = React.useState({
    loginOrEmailOrPhone: '',
    password: '',
  });

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        await register(registerForm);
      } else {
        await login(loginForm);
      }
      navigate('/');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page page--auth">
      <h1>{isRegister ? 'Регистрация' : 'Вход'}</h1>
      <form data-registration className="auth-form" onSubmit={handleSubmit}>
        {isRegister ? (
          <>
            <input
              type="text"
              placeholder="Имя"
              value={registerForm.name}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={registerForm.email}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, email: e.target.value }))
              }
              required
            />
            <input
              type="text"
              placeholder="Логин"
              value={registerForm.login}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, login: e.target.value }))
              }
              required
            />
            <input
              type="tel"
              placeholder="Телефон"
              value={registerForm.phone}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={registerForm.password}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, password: e.target.value }))
              }
              required
            />
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Email / логин / телефон"
              value={loginForm.loginOrEmailOrPhone}
              onChange={(e) =>
                setLoginForm((prev) => ({
                  ...prev,
                  loginOrEmailOrPhone: e.target.value,
                }))
              }
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm((prev) => ({ ...prev, password: e.target.value }))
              }
              required
            />
          </>
        )}
        {error && <p>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Отправка...' : isRegister ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </form>
      <button type="button" onClick={() => setIsRegister((prev) => !prev)}>
        {isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
      </button>
    </section>
  );
};

