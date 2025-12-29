export default function ProfileCard({title,quote,className="" }){

    return (
       <div className={`hover:scale-105 transition-transform duration-500 border rounded-lg shadow px-6 py-5 bg-gradient-to-r from-primary-bgFrom to-primary-bgTo ${className}`}>
    <h1 className="font-brand font-bold text-primary-700 text-2xl ">{title}</h1>
    <p className="font-brand font-bold text-primary-700 text-lg ">{quote}</p>       
        </div>
    )
}