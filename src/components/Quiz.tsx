import { useRef, useState } from 'react'
import { data } from '../data/data'
import type { IData } from '../types/data.types'

export const Quiz = () => {
	let [index, setIndex] = useState<number>(0)
	const [question, setQuestion] = useState<IData>(data[index])
	const [lock, setLock] = useState<boolean>(false)
	const [score, setScore] = useState<number>(0)
	const [reset, setReset] = useState<boolean>(false)
	const [isSelected, setIsSelected] = useState<boolean>(false)

	const option1 = useRef<HTMLLIElement>(null)
	const option2 = useRef<HTMLLIElement>(null)
	const option3 = useRef<HTMLLIElement>(null)
	const option4 = useRef<HTMLLIElement>(null)

	const optionArray = [option1, option2, option3, option4]

	const checkAnswer = (ans: number, correctAns: number) => {
		setIsSelected(false)
		if (!lock) {
			if (ans === correctAns) {
				optionArray[ans - 1].current?.classList.add('correct')
				setLock(true)
				setScore(prev => prev + 1)
			} else {
				optionArray[ans - 1].current?.classList.add('incorrect')
				optionArray[correctAns - 1].current?.classList.add('correct')
				setLock(true)
			}
		}
	}

	const nextHandleClick = (): void => {
		if (lock) {
			if (index === data.length - 1) {
				setReset(true)
			}
			setIndex(++index)
			setQuestion(data[index])
			setLock(false)
			optionArray.map(option => {
				option.current?.classList.remove('correct')
				option.current?.classList.remove('incorrect')
			})
		} else {
			setIsSelected(true)
		}
	}

	const resetHandleClick = (): void => {
		setIndex(0)
		setQuestion(data[0])
		setScore(0)
		setIsSelected(false)
		setLock(false)
		setReset(false)
	}

	return (
		<div className="quiz-block w-full bg-gray-100 rounded-2xl text-black p-6 max-w-130 sm:p-8">
			<h1 className="text-center text-2xl mb-5">Quiz App</h1>
			<hr className="mb-5 bg-black h-0.5" />
			{reset ? (
				<>
					<p className="text-xl mb-5">
						Your Score {score} out of {data.length}
					</p>
					<div className="w-full flex justify-center">
						<button
							className="relative w-36 h-12 bg-purple-900 rounded-lg text-white text-[1.1rem] cursor-pointer hover:bg-purple-700 ease duration-300 sm:w-46 sm:h-14 sm:text-xl"
							onClick={resetHandleClick}
						>
							Reset
						</button>
					</div>
				</>
			) : (
				<>
					{isSelected ? (
						<p className="text-xl text-red-500 mb-5">Please, select option</p>
					) : (
						<></>
					)}
					<p className="text-xl mb-5">
						{index + 1}. {question.question}
					</p>
					<ul className="mb-5 sm:mb-8">
						<li
							ref={option1}
							onClick={() => checkAnswer(1, question.correct)}
							className="list-item"
						>
							{question.option1}
						</li>
						<li
							ref={option2}
							onClick={() => checkAnswer(2, question.correct)}
							className="list-item"
						>
							{question.option2}
						</li>
						<li
							ref={option3}
							onClick={() => checkAnswer(3, question.correct)}
							className="list-item"
						>
							{question.option3}
						</li>
						<li
							ref={option4}
							onClick={() => checkAnswer(4, question.correct)}
							className="list-item"
						>
							{question.option4}
						</li>
					</ul>
					<div className="w-full flex flex-col items-center justify-start">
						<button
							className="relative w-36 h-12 bg-purple-900 rounded-lg text-white text-[1.1rem] cursor-pointer mb-5 hover:bg-purple-700 ease duration-300 sm:w-46 sm:h-14 sm:text-xl sm:mb-8"
							onClick={nextHandleClick}
						>
							Next
						</button>
						<p className="text-[1rem] sm:text-[1.2rem]">
							{index + 1} of {data.length} questions
						</p>
					</div>
				</>
			)}
		</div>
	)
}
