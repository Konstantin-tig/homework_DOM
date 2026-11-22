import { getComments } from './api.js'
import { setComments } from './data.js'
import { renderComments } from './render.js'
import { initEventListeners } from './handlers.js'

export const fetchAndRenderComments = () => {
    return getComments()
        .then((data) => {
            setComments(data)
            renderComments()
        })
        .catch((error) => {
            console.error(error)
        })
}

renderComments()
fetchAndRenderComments()
initEventListeners()
