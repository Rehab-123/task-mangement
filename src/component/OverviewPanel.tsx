import { TbPointFilled } from "react-icons/tb";

export default function OverviewPanel({counts}: {counts:{all: number , ch: number , cl: number , cm: number , comp:number}}){
  return (
    <div className="w-full p-4 border border-white rounded-3 bg-white flex justify-center rounded-xl">
        <div className="container flex justify-between gap-4">
          <div className="flex flex-col grow">
              <div className="flex justify-between font-Inter font-semibold text-[11px] leading-3.5">
                <p className="text-[#131B2E]">{counts.comp} of {counts.all} tasks completed</p>
                <h3 className="text-[#3525CD]">{Math.floor((counts.comp / counts.all) * 100)}%</h3>
              </div>
              <input type="range" step={2/100} value={(counts.comp / counts.all) * 100}/>
          </div>
          <div className="bg-[#FFDAD6] text-[#BA1A1A] font-Inter font-semibold text-[11px] leading-3.5 tracking-[0.22px] py-1 px-2 flex gap-1 items-center rounded-4xl">
              <TbPointFilled/>
              <p> {counts.ch} Urgent Tasks</p>
          </div>
        </div>
        </div>
  )
}
