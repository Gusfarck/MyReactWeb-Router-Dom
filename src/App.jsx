import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <div className='min-h-screen flex flex-col bg-pink-100'>
      <Header />

      <main className='flex-grow container mx-auto px-4 py-12'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold text-gray-800 mb-4'>สิ่งที่คุณจะได้เรียนรู้</h2>
          <p>Workshop นี้ครอบคลุมเทคโนโลยีและแนวคิดสำคัญในการเรียนรู้ที่สำคัญในการพัฒนาเว็บยุตใหม่</p>
        </div>
      </main>
    </div>
      
      <Footer />
    </>
  )
}

export default App