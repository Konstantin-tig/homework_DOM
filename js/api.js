import { formatDate } from './utils.js'

const host = 'https://' + 'wedev-api.sky.pro/api/todos'

const initialComments = [
    {
        name: 'Глеб Фокин',
        date: '12.02.22 12:18',
        text: 'Это будет первый комментарий на этой странице',
        likes: 3,
        isLiked: false,
    },
    {
        name: 'Варвара Н.',
        date: '13.02.22 19:22',
        text: 'Мне нравится как оформлена эта страница! ❤',
        likes: 75,
        isLiked: true,
    },
]

const mapTodosToComments = (todos) => {
    const serverComments = todos.map((item) => {
        const separatorIndex = item.text.indexOf(': ')
        const hasAuthor = separatorIndex !== -1

        return {
            name: hasAuthor
                ? item.text.slice(0, separatorIndex)
                : 'Пользователь',
            date: item.created_at
                ? formatDate(new Date(item.created_at))
                : formatDate(new Date()),
            text: hasAuthor ? item.text.slice(separatorIndex + 2) : item.text,
            likes: 0,
            isLiked: false,
        }
    })

    return [...initialComments, ...serverComments]
}

export const getComments = () => {
    return fetch(host)
        .then((response) => {
            if (response.status === 500) {
                throw new Error('Сервер сломался, попробуй позже')
            }
            if (!response.ok) {
                throw new Error('Ошибка при получении комментариев')
            }
            return response.json()
        })
        .then((responseData) => {
            return mapTodosToComments(responseData.todos)
        })
}

export const postComment = ({ name, text }) => {
    // Используем эндпоинт /with-error для проверки 500-й и 400-й ошибок
    return fetch(host + '/with-error', {
        method: 'POST',
        body: JSON.stringify({
            text: `${name}: ${text}`,
            name,
            forceError: true,
        }),
    })
        .then((response) => {
            if (response.status === 400 || name.length < 3 || text.length < 3) {
                throw new Error(
                    'Имя и комментарий должны быть не короче 3 символов',
                )
            }
            if (response.status === 500) {
                throw new Error('Сервер сломался, попробуй позже')
            }
            if (!response.ok) {
                throw new Error('Ошибка при добавлении комментария')
            }
            return response.json()
        })
        .then((responseData) => {
            return mapTodosToComments(responseData.todos)
        })
}
