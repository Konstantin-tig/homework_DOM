import { getComments } from './api.js'
import { setComments } from './data.js'
import { renderComments } from './render.js'
import { initEventListeners } from './handlers.js'
import { delay } from './utils.js'

export const fetchAndRenderComments = (isFirstLoad = false) => {
    const commentsList = document.querySelector('.comments')

    if (isFirstLoad) {
        commentsList.innerHTML =
            '<li class="comment">Пожалуйста, подождите, загружаю комментарии...</li>'
    }

    return getComments()
        .then((data) => {
            return isFirstLoad ? delay(3000).then(() => data) : data
        })
        .then((data) => {
            setComments(data)
            renderComments()
        })
        .catch((error) => {
            console.error(error)
            if (isFirstLoad) {
                commentsList.innerHTML =
                    '<li class="comment">Не удалось загрузить комментарии. Попробуйте обновить страницу.</li>'
            }
        })
}

fetchAndRenderComments(true)
initEventListeners()
