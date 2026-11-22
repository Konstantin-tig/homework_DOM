import { comments, toggleLike } from './data.js'
import { sanitizeHtml } from './utils.js'
import { renderComments } from './render.js'
import { postComment } from './api.js'
import { fetchAndRenderComments } from './index.js'

export const initEventListeners = () => {
    const commentsList = document.querySelector('.comments')
    const nameInput = document.querySelector('.add-form-name')
    const textInput = document.querySelector('.add-form-text')
    const addButton = document.querySelector('.add-form-button')

    commentsList.addEventListener('click', (event) => {
        const likeButton = event.target.closest('.like-button')
        const commentItem = event.target.closest('.comment')

        if (likeButton) {
            event.stopPropagation()
            const index = likeButton.dataset.index
            toggleLike(index)
            renderComments()
            return
        }

        if (commentItem) {
            const index = commentItem.dataset.index
            const comment = comments[index]
            if (!comment) return

            textInput.value = `> ${comment.text}\n\n${comment.name}, `
            textInput.focus()
        }
    })

    addButton.addEventListener('click', () => {
        nameInput.style.backgroundColor = ''
        textInput.style.backgroundColor = ''

        const isNameEmpty = nameInput.value.trim() === ''
        const isTextEmpty = textInput.value.trim() === ''

        if (isNameEmpty || isTextEmpty) {
            if (isNameEmpty) nameInput.style.backgroundColor = '#ffcccc'
            if (isTextEmpty) textInput.style.backgroundColor = '#ffcccc'
            return
        }

        postComment({
            name: sanitizeHtml(nameInput.value.trim()),
            text: sanitizeHtml(textInput.value.trim()),
        })
            .then(() => {
                nameInput.value = ''
                textInput.value = ''
                return fetchAndRenderComments()
            })
            .catch((error) => {
                console.error(error)
                alert(error.message)
            })
    })

    nameInput.addEventListener(
        'input',
        () => (nameInput.style.backgroundColor = ''),
    )
    textInput.addEventListener(
        'input',
        () => (textInput.style.backgroundColor = ''),
    )
}
