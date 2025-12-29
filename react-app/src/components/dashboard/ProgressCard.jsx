export default function ProgressCard({title,className=""}){

    return (
         <div className={`hover:scale-105 transition-transform duration-500 border rounded-lg shadow px-6 py-5 bg-gradient-to-r from-primary-bgFrom to-primary-bgTo ${className}`}>
    <h1 className="font-brand font-bold text-primary-700 text-2xl ">{title}</h1>
    {[4,2,5,5,3,2,3].map((num,index) =>(
        <button className="border bg-primary-600 text-white rounded px-2"
         key={index}>{num}</button>
    ))}
        </div>
    )
}