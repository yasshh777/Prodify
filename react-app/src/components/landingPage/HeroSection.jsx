import productivity from '../../assets/productivity.svg'
import Typewriter from 'typewriter-effect';
import { useNavigate } from 'react-router-dom';

export default function Hero({title,slogan,btname}) {
   const navigate = useNavigate();
    return (
        <section className="bg-gradient-to-r from-primary-bgFrom to-primary-bgTo py-6">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-8">
            <div className="flex-1  text-center md:text-left">
            <h1 className=" py-5 text-4xl font-brand text-primary-700 mb-4 ">
            <Typewriter
                onInit={(typewriter) => {
                typewriter
                .typeString(title)
                .start();
                }}
                options={{
                loop: false,
                delay: 75,
                cursor: '|',
                }}
                />

        </h1>
        <p className="font-brand py-3 text-2xl text-primary-600 mb-6">{slogan}</p>


        <button onClick={() => navigate('/dashboard')} className="bg-primary-600 hover:bg-primary-700 text-white  rounded shadow-lg transition-all duration-300 hover:scale-105 font-brand px-2 py-2 text-lg  focus:ring-2 focus:ring-violet-400"  >{btname}</button>
            </div> 

            <div className="flex-1">
                <img src={productivity} alt="error" className="w-full max-w-md mx-auto rounded-lg shadow-md" />
            </div>
            </div>
        </section>
    )
}