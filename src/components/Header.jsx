import React from 'react'


const Header = () => {
  return (
    <>
        <header className='bg-gradient-to-r from-blue-600 to-pink-400 text-while shadow-lg'>  
            <div className='container mx-auto px-4 py-6'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                        {/* icon */}
                        <h1 className='text-2xl font-bold'>React FullWebapp</h1>
                    </div>
                    <nav>
                        <ul className='flex space-x-6'>
                            <il>
                                <a href="" className='hover:text-blue-200 transition-colos duration-200'>Home</a>
                            </il>
                            <il>
                                <a href="" className='hover:text-blue-200 transition-colos duration-200'>About</a>
                            </il>
                            <il>
                                <a href="" className='hover:text-blue-200 transition-colos duration-200'>Service</a>
                            </il>
                            <il>
                                <a href="" className='hover:text-blue-200 transition-colos duration-200'>Contack</a>
                            </il>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    </>
  )
}

export default Header