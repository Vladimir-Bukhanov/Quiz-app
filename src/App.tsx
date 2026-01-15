const Quiz = () => {
	return (
		<div className="quiz-block w-full bg-gray-100 rounded-2xl text-black p-6 max-w-130 sm:p-8">
			<h1 className="text-center text-2xl mb-5">Quiz App</h1>
			<hr className="mb-5 bg-black h-0.5" />
			<p className="text-xl mb-5">1. How do you do?</p>
			<ul className="mb-5 sm:mb-8">
				<li className="list-item">First option</li>
				<li className="list-item">Second option</li>
				<li className="list-item">Third option</li>
				<li className="list-item">Fourth option</li>
			</ul>
			<div className="w-full flex flex-col items-center justify-start">
				<button className="relative w-36 h-12 bg-purple-900 rounded-lg text-white text-[1.1rem] cursor-pointer mb-5 hover:bg-purple-700 ease duration-300 sm:w-46 sm:h-14 sm:text-xl sm:mb-8">
					Next
				</button>
				<p className="text-[1rem] sm:text-[1.2rem]">1 of 5 questions</p>
			</div>
		</div>
	)
}

export default function App() {
	return (
		<div className="container mx-auto h-screen flex flex-col items-center justify-center">
			<Quiz />
		</div>
	)
}
