import React from 'react'

const footer = () => {
    return (
        <footer class="bg-gradient-to-r from-blue-600 to-pink-400 text-white py-12">
            <div class="container mx-auto px-4 py-8">
                <div class="grid grid-cols-1 md-grid-cols-3 gap-8">
                    <div>
                        <h1 class="text-xl font-bold mb-4">เกี่ยวกับเรา</h1>
                        <p>Welcome 1412</p>
                    </div>

                <div>
                    <h3 className='text-xl font-bold mb-4'>ด่วยจี๋</h3>
                    <ul class="space-y-2">
                        <li>
                        <a href="#" class="hover:text-gray-400">Home</a>
                        <a href="#" class="hover:text-gray-400">About</a>
                        <a href="#" class="hover:text-gray-400">Service</a>
                        <a href="#" class="hover:text-gray-400">Contact</a>
                        </li>
                    </ul>
                </div>

                    <div class="flex space-x-4">
                        <a href="#" class="hover:text-gray-400">FB gus</a>
                        <a href="#" class="hover:text-gray-400">TW gus</a>
                        <a href="#" class="hover:text-gray-400">IG gus</a>
                    </div>
                </div>
                <p class="text-center text-gray-400 mt-6">&copy; 2025 MyBrand. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default footer