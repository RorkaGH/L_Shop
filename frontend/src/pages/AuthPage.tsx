import React from 'react';

export const AuthPage: React.FC = () => {
  const [isRegister, setIsRegister] = React.useState<boolean>(true);

  return (
    <section className="page page--auth">
      <h1>{isRegister ? 'Регистрация' : 'Вход'}</h1>
      <form data-registration className="auth-form">
        {/* Здесь позже подключите стейт и вызовы /auth/register и /auth/login */}
      </form>
      <button type="button" onClick={() => setIsRegister((prev) => !prev)}>
        {isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
      </button>
    </section>
  );
};

