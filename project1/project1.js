const word = document.querySelector('#word')
const input = document.querySelector('#input')
const submit = document.querySelector('#submit')
const message = document.querySelector('#message')

const history = document.querySelector('#history')
const scoreText = document.querySelector('#score')
const restart = document.querySelector('#restart')

let currentWord = '마우스'
let usedWords = ['마우스']
let score = 0

const checkWord = () => {
    const newWord = input.value

    // 한글 및 글자 수 검사
    if (newWord === '') {
        message.innerText = '두 글자 이상의 한글 단어를 입력하세요'
        return
    }

    // match 확인
    if (currentWord[currentWord.length - 1] !== newWord[0]) {
        message.innerText = '첫 글자가 맞지 않습니다'
        return
    }

    // 중복 단어 검사
    if (usedWords.includes(newWord)) {
        message.innerText = '이미 사용한 단어입니다!'
        return
    }

    // 단어 및 점수 갱신과 초기화...
    currentWord = newWord
    usedWords.push(newWord)
    score++

    word.innerText = currentWord
    scoreText.innerText = score
    history.innerText = usedWords.join(' > ')

    message.innerText = ''
    input.value = ''
}

submit.addEventListener('click', checkWord)

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkWord()
    }
})

restart.addEventListener('click', () => {
    currentWord = '마우스'
    usedWords = ['마우스']
    score = 0

    word.innerText = currentWord
    scoreText.innerText = score
    history.innerText = usedWords.join(' → ');

    message.innerText = ''
    input.value = ''
})