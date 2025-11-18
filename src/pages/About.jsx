import React from 'react'

const About = () => {
	return (
		<>
			<header className="pb-16 text-center bg-gradient-to-r from-green-500 via-teal-500 to-blue-600 text-white py-24">
				<h2 className="text-4xl font-extrabold">About Us</h2>
				<p className="text-lg mt-4">This is a simple React + Vite demo application showing an About page.</p>
			</header>

			<section className="max-w-3xl mx-auto py-12 px-6">
				<div className="bg-white shadow rounded-lg p-8">
					<h3 className="text-2xl font-semibold mb-4">Our mission</h3>
					<p className="text-gray-700">We build small demos and starter templates to help you ship faster.</p>
				</div>
			</section>
		</>
	)
}

export default About

