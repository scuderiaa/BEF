'use-client'

function page() {
  return (
    <div className="w-full bg-[#0f0f1e] tracking-wide">
      <div className="w-30 h-screen mx-auto flex justify-center items-center">
      <form action="">
        <label htmlFor="email" className="mb-2 text-sm font-medium text-white">Email address</label>
        <input type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your email"></input>
        <button type="submit" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">Submit</button>
      </form>
      </div>

    </div>
  )
}

export default page