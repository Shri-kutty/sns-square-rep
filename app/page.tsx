import Navbar from "./components/Navbar";
import BlogCard from "./components/BlogCard";
import CTA from "./components/CTA";
import Footer from "./components/Footer"; 
import FloatingIcons from "./components/FloatingIcons";



export default function Home() {

  const blogs = [
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1770210882%2Fblogs%2Fvm55oeb5hh1jrjgcfw1s.jpg&w=640&q=75",
      title:
        "Sns Square Consultancy Services Redefining Enterprise Transformation With Agentic Intelligence",
      date: "Feb 4, 2026",
    },
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1770122657%2Fblogs%2Fucjdj2efypejdd3lhzly.jpg&w=640&q=75",
      title:
        "Apple Expands Hyderabad GCC To Strengthen India's Global Role",
      date: "Feb 3, 2026",
    },
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1770037632%2Fblogs%2Fpfft2bvqicbzquxp7nr5.jpg&w=640&q=75",
      title:
        "From Policy To Prosperity How GCCs Power India's Growth",
      date: "Feb 2, 2026",
    },
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1770037403%2Fblogs%2Fn1vqljeijagiaz0sfr29.jpg&w=640&q=75",
      title:
        "From Policy To Prosperity How GCCs Power India's Growth",
      date: "Feb 2, 2026",
    },
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1769749438%2Fblogs%2Ftml8fqkrmh6z7qxy5qkv.jpg&w=640&q=75",
      title:
        "From Policy To Prosperity How GCCs Power India's Growth",
      date: "Feb 2, 2026",
    },
    {
      img: "https://snssquare.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdnn3ewv93%2Fimage%2Fupload%2Fv1769745936%2Fblogs%2Fgbdpw0wlwz7fmpul5tmd.jpg&w=640&q=75",
      title:
        "From Policy To Prosperity How GCCs Power India's Growth",
      date: "Feb 2, 2026",
    },
  ];

  const categories = [
    "All",
    "AI Insights",
    "Healthcare",
    "Information Technology",
    "Insurance",
    "Our Story",
    "Supply Chain",
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      <Navbar />
      <section className="px-16 py-16">
        <h1 className="text-7xl font-bold text-gray-900 mb-4">
          Blog
        </h1>

        <p className="text-xl text-gray-600">
          The latest innovations and wins in AI-powered agents from Square
        </p>
      </section>



      <div className="px-20 flex flex-wrap gap-4 mb-14">
        {categories.map((cat, index) => (
          <button
            key={index}
            className="px-6 py-2 rounded-full bg-white border border-gray-300 hover:bg-gray-100"
          >
            {cat}
          </button>
        ))}

      </div>

      <section className="px-20 grid md:grid-cols-3 gap-10 pb-20">

        {blogs.map((blog, i) => (
          <BlogCard key={i} {...blog} />
        ))}
      </section>
    
      <div className="flex justify-center my-10">
        <button className="px-8 py-3 border border-black rounded-lg hover:bg-black hover:text-white transition">
          Show More
        </button>
      </div>

      <CTA />
      <Footer />
      <FloatingIcons />
     
    </div >
  );
}
