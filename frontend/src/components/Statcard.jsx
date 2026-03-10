export default function Statcard({title,value}){

  return(

    <div
      className="
      bg-white
      rounded-xl
      shadow-md
      p-6
      transform transition
      hover:-translate-y-1
      hover:shadow-xl
      "
    >

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h3 className="text-2xl font-bold mt-2">
        {value}
      </h3>

    </div>

  );

}