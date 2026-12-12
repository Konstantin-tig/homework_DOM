import { comments, token, userName } from './data.js'
import { initCommentEvents } from './handlers.js'

export const renderComments = ({ appEl, onGoToLogin, onCommentAdded }) => {
    const commentsHtml = comments
        .map((comment, index) => {
            const likeClass = comment.isLiked ? '-active-like' : ''
            const loadingLikeClass = comment.isLikeLoading
                ? '-loading-like'
                : ''

            return `
        <li class="comment" data-index="${index}">
          <div class="comment-header">
            <div>${comment.name}</div>
            <div>${comment.date}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${comment.text}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button data-index="${index}" class="like-button ${likeClass} ${loadingLikeClass}" ${comment.isLikeLoading ? 'disabled' : ''}></button>
            </div>
          </div>
        </li>
      `
        })
        .join('')

    const bottomHtml = token
        ? `
      <div class="add-form">
        <input
          type="text"
          class="add-form-name"
          value="${userName}"
          readonly
        />
        <textarea
          class="add-form-text"
          placeholder="Введите ваш комментарий"
          rows="4"
        ></textarea>
        <div class="add-form-row">
          <button class="add-form-button">Написать</button>
        </div>
      </div>
    `
        : `
      <div style="margin-top: 20px;">
        Чтобы добавить комментарий, <a href="#" id="auth-link" style="color: #bcec30;">авторизуйтесь</a>.
      </div>
    `

    appEl.innerHTML = `
    <div class="container">
      <ul class="comments">
        ${commentsHtml}
      </ul>
      ${bottomHtml}
    </div>
  `

    if (!token) {
        document.getElementById('auth-link').addEventListener('click', (e) => {
            e.preventDefault()
            onGoToLogin()
        })
    }

    initCommentEvents({ onCommentAdded })
}
