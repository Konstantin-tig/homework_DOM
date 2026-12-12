import { comments, token } from './data.js'
import { sanitizeHtml, delay } from './utils.js'
import { postComment } from './api.js'

export const initCommentEvents = ({ onCommentAdded }) => {
    const commentsList = document.querySelector('.comments')
    const addForm = document.querySelector('.add-form')
    const nameInput = document.querySelector('.add-form-name')
    const textInput = document.querySelector('.add-form-text')
    const addButton = document.querySelector('.add-form-button')

    commentsList.addEventListener('click', (event) => {
        const likeButton = event.target.closest('.like-button')
        const commentItem = event.target.closest('.comment')

        if (likeButton) {
            event.stopPropagation()
            const index = likeButton.dataset.index
            const comment = comments[index]

            if (!comment || comment.isLikeLoading) return

            comment.isLikeLoading = true
            onCommentAdded()

            delay(2000).then(() => {
                comment.likes = comment.isLiked
                    ? comment.likes - 1
                    : comment.likes + 1
                comment.isLiked = !comment.isLiked
                comment.isLikeLoading = false
                onCommentAdded()
            })
            return
        }

        if (commentItem && textInput) {
            const index = commentItem.dataset.index
            const comment = comments[index]
            if (!comment) return

            textInput.value = `> ${comment.text}\n\n${comment.name}, `
            textInput.focus()
        }
    })

    if (!addForm || !addButton) return

    const loadingMessage = document.createElement('div')
    loadingMessage.textContent = 'Комментарий добавляется...'
    loadingMessage.style.display = 'none'
    loadingMessage.style.marginTop = '20px'
    addForm.after(loadingMessage)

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
            text: sanitizeHtml(textInput.value.trim()),
            token,
        })
            .then(() => {
                return delay(1500)
            })
            .then(() => {
                textInput.value = ''
                return onCommentAdded(true)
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
