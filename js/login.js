import { loginUser } from './api.js'
import { setUser } from './data.js'

export const renderLogin = ({ appEl, onLoginSuccess }) => {
    appEl.innerHTML = `
    <div class="container">
      <div class="add-form">
        <h3 style="margin-top: 0;">Форма входа</h3>
        <input
          type="text"
          class="add-form-name"
          id="login-input"
          placeholder="Введите логин"
          style="width: 100%; box-sizing: border-box; margin-bottom: 12px;"
        />
        <input
          type="password"
          class="add-form-name"
          id="password-input"
          placeholder="Введите пароль"
          style="width: 100%; box-sizing: border-box;"
        />
        <div class="add-form-row">
          <button class="add-form-button" id="login-button">Войти</button>
        </div>
      </div>
    </div>
  `

    const loginInput = document.getElementById('login-input')
    const passwordInput = document.getElementById('password-input')
    const loginButton = document.getElementById('login-button')

    loginButton.addEventListener('click', () => {
        const login = loginInput.value.trim()
        const password = passwordInput.value.trim()

        if (!login || !password) {
            alert('Введите логин и пароль')
            return
        }

        loginButton.disabled = true
        loginButton.textContent = 'Вход...'

        loginUser({ login, password })
            .then((responseData) => {
                setUser(responseData.user.token, responseData.user.name)
                onLoginSuccess()
            })
            .catch((error) => {
                alert(error.message)
            })
            .finally(() => {
                loginButton.disabled = false
                loginButton.textContent = 'Войти'
            })
    })
}
