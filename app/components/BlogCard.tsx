type BlogCardProps = {
  img: string;
  title: string;
  date: string;
};

export default function BlogCard({ img, title, date }: BlogCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300">
      
      <img
        src={img}
        alt="blog"
        className="rounded-t-2xl w-full h-[220px] object-cover"
      />

      <div className="p-6">
        <h2 className="text-xl font-semibold mb-3 leading-snug">
          {title}
        </h2>

        <p className="text-gray-500">{date}</p>
      </div>
    </div>
  );
}
