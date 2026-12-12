import { getComments } from './api.js'
import { setComments } from './data.js'
import { renderComments } from './render.js'
import { renderLogin } from './login.js'
import { delay } from './utils.js'

const appEl = document.getElementById('app')

const renderMainPage = () => {
    renderComments({
        appEl,
        onGoToLogin: () => {
            renderLogin({
                appEl,
                onLoginSuccess: () => {
                    renderMainPage()
                },
            })
        },
        onCommentAdded: (shouldRefetch = false) => {
            if (shouldRefetch) {
                return fetchAndRenderComments()
            }
            renderMainPage()
        },
    })
}

export const fetchAndRenderComments = (isFirstLoad = false) => {
    if (isFirstLoad) {
        appEl.innerHTML =
            '<div class="container"><ul class="comments"><li class="comment">Пожалуйста, подождите, загружаю комментарии...</li></ul></div>'
    }

    return getComments()
        .then((data) => {
            return isFirstLoad ? delay(1500).then(() => data) : data
        })
        .then((data) => {
            setComments(data)
            renderMainPage()
        })
        .catch((error) => {
            console.error(error)

            const errorMessage =
                error.message === 'Failed to fetch'
                    ? 'Кажется, у вас сломался интернет, попробуйте позже'
                    : error.message

            alert(errorMessage)

            if (isFirstLoad) {
                appEl.innerHTML = `<div class="container"><ul class="comments"><li class="comment">${errorMessage}</li></ul></div>`
            }
        })
}

fetchAndRenderComments(true)
