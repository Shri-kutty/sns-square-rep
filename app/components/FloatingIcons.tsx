import { HiOutlineMail } from "react-icons/hi";
import { BiMessageRounded } from "react-icons/bi";

export default function FloatingIcons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      {/* Mail Button */}
      <button className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition">
        <HiOutlineMail size={28} />
      </button>

      {/* Chat Button */}
      <button className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center shadow-lg hover:scale-110 transition">
        <BiMessageRounded size={28} />
      </button>

    </div>
  );
}
