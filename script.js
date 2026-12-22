import { WORDS } from './words.js'

const getRandomWordIndex = (min, max) => Math.floor(Math.random() * (max - min + 1))
let inventedWord = WORDS[getRandomWordIndex(0, 19)]
let errorCount = 0
let correctLetterCount = 0

const buttons = document.querySelectorAll('.key')
const letters = document.querySelectorAll('.tile')
const parts = document.querySelectorAll('.part')
const restartBtn = document.getElementsByClassName('restart')[0]
const errorLabel = document.getElementsByClassName('attempts')[0]

buttons.forEach(btn => {
	btn.addEventListener('click', event => {
		clickLetter(btn, event)
	})
})

restartBtn.addEventListener('click', () => {
	resetAll()
})

const resetAll = () => {
	inventedWord = WORDS[getRandomWordIndex(0, 19)]
	parts.forEach(p => p.classList.remove('show'))
	errorCount = 0
	correctLetterCount = 0
	buttons.forEach(b => {
		b.style.background = '#d3d6da'
		b.disabled = false
	})
	letters.forEach(l => {
		l.textContent = ''
		l.style.borderColor = '#d3d6da'
	})
	errorLabel.textContent = `Помилки: ${errorCount} / 6`
}

const clickLetter = (btn, event) => {
	const letter = event.currentTarget.textContent.trim()
	if (inventedWord.includes(letter)) {
		for (let i = 0; i < 6; i++) {
			if (letter === inventedWord[i]) {
				btn.style.background = '#26ff00'
				correctLetterCount++
				for (let j = 0; j < 6; j++) {
					letters[i].textContent = letter
					letters[i].style.borderColor = '#26ff00'
				}
				if (correctLetterCount === 6) {
					buttons.forEach(b => {
						b.disabled = true
					})
					setTimeout(() => {
						alert(`Ви перемогли! Загадане слово - ${inventedWord}`)
					}, 50)
				}
			}
		}
	} else {
		errorCount++
		parts[errorCount - 1].classList.add('show')
		errorLabel.textContent = `Помилки: ${errorCount} / 6`
		btn.style.background = '#fd2020'

		if (errorCount === 6) {
			buttons.forEach(b => {
				b.disabled = true
			})
			setTimeout(() => {
				alert(`Ви програли! Загадане слово було - ${inventedWord}. Програма загадала нове слово`)
				resetAll()
			}, 50)
		}
	}
	btn.disabled = true
}

document.addEventListener('keydown', event => {
	buttons.forEach(btn => {
		if (event.key.toLowerCase() === btn.textContent.toLowerCase()) btn.click()
	})
})
