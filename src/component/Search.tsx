import { CiSearch } from "react-icons/ci";
import {type Dispatch, type SetStateAction } from "react";

export default function Search({ counts , search , setSearch}: { search:string, setSearch:Dispatch<SetStateAction<string>>,
    counts:{all: number , ch: number , cl: number , cm: number , comp:number}}) {
    let inputStyle = "w-full rounded-md bg-transparent placeholder:font-Inter placeholder:text-[12px] placeholder:text-[#777587] focus:outline-none focus:border-transparent";
  return (
    <div className="w-full flex justify-center">

        <div className="container flex gap-2">

        <div className="bg-white w-[453.29px] rounded-lg flex  items-center gap-[14.5px] p-3">
        <CiSearch/>
        <input placeholder="Search tasks by title or description..." className={inputStyle} value={search} onChange={((e)=>setSearch(e.target.value))}/>
        </div>

        <div className="w-[266.71px] bg-[#E2E7FF] rounded-xl flex items-center gap-2 p-1 py-0">
            <div className="bg-[#4F46E5] py-1.5 px-2 rounded-lg flex w-[52.76px] gap-1 font-Inter font-semibold text-[11px] leading-3.5 text-white">
                <h3>All</h3>
                <p className="bg-[#FFFFFF33] px-1.5 rounded-full">{counts.all}</p>
            </div>
            <div className="flex gap-1 font-Inter font-semibold text-[11px] leading-3.5 text-[#464555] py-1.5 px-1">
                <h3>High</h3>
                <p  className="text-[10px] text-[#BA1A1A] bg-[#FFDAD6] px-1.5 rounded-full">{counts.ch}</p>
            </div>
            <div className="flex gap-1 font-Inter font-semibold text-[11px] leading-3.5 text-[#464555] py-1.5 px-1">
                <h3>Medium</h3>
                <p  className="text-[10px] text-[#B45309] bg-[#FEF3C7] px-1.5 rounded-full">{counts.cm}</p>
            </div>
            <div className="flex gap-1 font-Inter font-semibold text-[11px] leading-3.5 text-[#464555] py-1.5 px-1">
                <h3>Low</h3>
                <p  className="text-[10px] text-[#0369A1] bg-[#E0F2FE] px-1.5 rounded-full">{counts.cl}</p>
            </div>
        </div>

        </div>

    </div>
  )
}