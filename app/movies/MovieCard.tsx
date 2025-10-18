interface MovieCardProps {
  title: string
  year: string
  poster: string
  type: string
}

export default function MovieCard({ title, year, poster, type }: MovieCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg border-4 border-gray-800 hover:scale-105 transition-transform">
      <img
        src={poster !== "N/A" ? poster : "/no-image.jpg"}
        alt={title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4 text-center">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-500">{year}</p>
        <span className="mt-2 inline-block px-3 py-1 text-sm bg-blue-600 text-white rounded-full">
          {type.toUpperCase()}
        </span>
      </div>
    </div>
  )
}
