import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contack from '../pages/Contack'

const Header = () => {
    return (
        <>
            <Router>
                <header className='bg-gradient-to-r from-blue-600 to-pink-400 text-while shadow-lg'>
                    <div className='container mx-auto px-4 py-6'>
                        <div className='flex items-center justify-between'>
                            <div className='flex items-center space-x-2'>
                                {/* icon */}
                                <h1 className='text-2xl font-bold'>React FullWebapp</h1>
                            </div>
                            <nav>
                                <ul className='flex space-x-6'>
                                    <li>
                                        <Link to="/" className='text-white hover:text-gray-300'>Home</Link>
                                    </li>
                                    <li>
                                        <Link to="/about" className='text-white hover:text-gray-300'>About</Link>
                                    </li>
                                    <li>
                                        <Link to="/Contack" className='text-white hover:text-gray-300'>Contack</Link>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </header>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/contack' element={<Contack />} />
                </Routes>
            </Router>
        </>
    )
}

export default Header