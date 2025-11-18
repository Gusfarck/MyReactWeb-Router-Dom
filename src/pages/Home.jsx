import React from 'react'
import Header from '../components/Header'

const Home = () => {
	return (
		<>
		
			<header className="pb-20 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-24">
				<h1 className="text-5xl font-extrabold">Welcome to React FullWebapp</h1>
				<p className="mt-4 text-lg">A small demo app built with Vite, React and Tailwind.</p>
			</header>

			<main className="max-w-4xl mx-auto py-12 px-6">
				<section className="bg-white shadow rounded-lg p-8">
					<h2 className="text-2xl font-semibold mb-4">Get started</h2>
					<p className="text-gray-700">Use the navigation above to explore the site. This home page is intentionally minimal.</p>
				</section>
			</main>
		</>
	)
}

export default Home

