import React from 'react'

const Contack = () => {
  return (
    <>
    
      <header className="pb-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-24">
        <h2 className="text-4xl font-extrabold">ติดต่อเรา</h2>
        <p className="text-lg mt-4">เรายินดีให้คำปรึกษาและช่วยเหลือคุณทุกเรื่องเกี่ยวกับเว็บไซต์</p>
      </header>

      <section className="max-w-3xl mx-auto py-16 px-6">
        <form className="bg-white shadow-md rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">ชื่อของคุณ</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400" />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">อีเมล</label>
            <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400" />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">ข้อความ</label>
            <textarea rows="5" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"></textarea>
          </div>

          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
            ส่งข้อความ
          </button>
        </form>
      </section>

    </>
  )
}

export default Contack