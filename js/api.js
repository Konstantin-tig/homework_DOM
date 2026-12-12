import { formatDate } from './utils.js'

const host = 'https://' + 'wedev-api.sky.pro/api/v2/konstantin-tig/comments'
const loginHost = 'https://' + 'wedev-api.sky.pro/api/user/login'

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

const mapApiComments = (apiComments) => {
    const serverComments = apiComments.map((comment) => ({
        name: comment.author.name,
        date: comment.date
            ? formatDate(new Date(comment.date))
            : formatDate(new Date()),
        text: comment.text,
        likes: comment.likes || 0,
        isLiked: false,
    }))

    return [...initialComments, ...serverComments]
}

export const getComments = () => {
    return fetch(host, {
        method: 'GET',
    })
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
            return mapApiComments(responseData.comments)
        })
}

export const postComment = ({ text, token }) => {
    return fetch(host, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            text,
            forceError: true,
        }),
    }).then((response) => {
        if (response.status === 400 || text.length < 3) {
            throw new Error('Комментарий должен быть не короче 3 символов')
        }
        if (response.status === 401) {
            throw new Error('Нет авторизации')
        }
        if (response.status === 500) {
            throw new Error('Сервер сломался, попробуй позже')
        }
        if (!response.ok) {
            throw new Error('Ошибка при добавлении комментария')
        }
        return response.json()
    })
}

export const loginUser = ({ login, password }) => {
    return fetch(loginHost, {
        method: 'POST',
        body: JSON.stringify({
            login,
            password,
        }),
    }).then((response) => {
        if (response.status === 400) {
            throw new Error('Неверный логин или пароль')
        }
        if (response.status === 500) {
            throw new Error('Сервер сломался, попробуй позже')
        }
        if (!response.ok) {
            throw new Error('Ошибка авторизации')
        }
        return response.json()
    })
}
