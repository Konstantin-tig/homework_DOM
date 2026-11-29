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
            return isFirstLoad ? delay(1500).then(() => data) : data
        })
        .then((data) => {
            setComments(data)
            renderComments()
        })
        .catch((error) => {
            console.error(error)

            const errorMessage =
                error.message === 'Failed to fetch'
                    ? 'Кажется, у вас сломался интернет, попробуйте позже'
                    : error.message

            alert(errorMessage)

            if (isFirstLoad) {
                commentsList.innerHTML = `<li class="comment">${errorMessage}</li>`
            }
        })
}

fetchAndRenderComments(true)
initEventListeners()
