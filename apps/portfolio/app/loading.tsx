import logo from "@/public/my-image.png";
import Image from "next/image";

export default function Loader() {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div className="rounded-full aspect-square p-0 relative">
        <Image
          src={logo}
          alt="Logo"
          width={64}
          height={64}
          className="z-100 w-full"
        />
        <div className="absolute top-0 left-0 w-full p-1 h-full bg-conic from-transparent via-black to-white rounded-full animate-spin -z-10">
          <div className="w-full h-full bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
