import PageNotFound from "../assets/pagenotfound.png"
import { Link } from 'react-router-dom' 

export const NotFound = () => {

  document.title = "Not Found";
  return (
    <main>
      <section className='flex flex-col justify-center items-center px-2'>
              <div className='flex flex-col justify-center items-center my-4 '>
                  <p className='text-7xl text-gray-700 font-bold my-10 dark:text-white pl-12'>404, Oops</p>
                  <div className='max-w-lg'>
                    <img className='rounded' src={PageNotFound} alt='Page not found' ></img>
                  </div>
              </div>
              <div>
                <Link to="/">
                  <button className='w-60 text-xl bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-lg px-4 py-2 font-medium text-white my-4'>Back to Cinemate</button>
                </Link>
              </div>
      </section>
    </main>
  )
}
