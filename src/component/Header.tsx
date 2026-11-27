import { IoCheckbox } from "react-icons/io5";

export default function Header() {
  return (
    <div className="w-full flex justify-center bg-white">
      <div className="container flex items-center p-4">
        <div className="flex gap-2 items-center">
          <IoCheckbox className="text-[#4F46E5] text-[32px]" />
          <h1 className="font-semibold text-[18px] leading-[22.5px] tracking-[-0.18px] text-[#131B2E] font-Inter">TaskFlow</h1>
        </div>
      </div>
    </div>
  )
}