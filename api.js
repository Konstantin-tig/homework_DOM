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
            date: formatDate(new Date(item.created_at)),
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
            if (!response.ok) {
                throw new Error('Ошибка при получении данных')
            }
            return response.json()
        })
        .then((responseData) => {
            return mapTodosToComments(responseData.todos)
        })
}

export const postComment = ({ name, text }) => {
    return fetch(host, {
        method: 'POST',
        body: JSON.stringify({
            text: `${name}: ${text}`,
        }),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Ошибка при добавлении комментария')
            }
            return response.json()
        })
        .then((responseData) => {
            return mapTodosToComments(responseData.todos)
        })
}
