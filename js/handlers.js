import { comments, setComments } from './data.js'
import { sanitizeHtml, delay } from './utils.js'
import { renderComments } from './render.js'
import { postComment } from './api.js'

export const initEventListeners = () => {
    const commentsList = document.querySelector('.comments')
    const addForm = document.querySelector('.add-form')
    const nameInput = document.querySelector('.add-form-name')
    const textInput = document.querySelector('.add-form-text')
    const addButton = document.querySelector('.add-form-button')

    const loadingMessage = document.createElement('div')
    loadingMessage.textContent = 'Комментарий добавляется...'
    loadingMessage.style.display = 'none'
    loadingMessage.style.marginTop = '20px'
    addForm.after(loadingMessage)

    commentsList.addEventListener('click', (event) => {
        const likeButton = event.target.closest('.like-button')
        const commentItem = event.target.closest('.comment')

        if (likeButton) {
            event.stopPropagation()
            const index = likeButton.dataset.index
            const comment = comments[index]

            if (!comment || comment.isLikeLoading) return

            comment.isLikeLoading = true
            renderComments()

            delay(2000).then(() => {
                comment.likes = comment.isLiked
                    ? comment.likes - 1
                    : comment.likes + 1
                comment.isLiked = !comment.isLiked
                comment.isLikeLoading = false
                renderComments()
            })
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

        addForm.style.display = 'none'
        loadingMessage.style.display = 'block'
        addButton.disabled = true

        postComment({
            name: sanitizeHtml(nameInput.value.trim()),
            text: sanitizeHtml(textInput.value.trim()),
        })
            .then((updatedComments) => {
                return delay(1500).then(() => updatedComments)
            })
            .then((updatedComments) => {
                setComments(updatedComments)
                renderComments()
                nameInput.value = ''
                textInput.value = ''
            })
            .catch((error) => {
                console.error(error)

                if (error.message === 'Failed to fetch') {
                    alert('Кажется, у вас сломался интернет, попробуйте позже')
                } else {
                    alert(error.message)
                }
            })
            .finally(() => {
                addForm.style.display = 'flex'
                loadingMessage.style.display = 'none'
                addButton.disabled = false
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
