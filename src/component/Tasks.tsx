import type { stateType, Values } from "./types"
import { GoPencil } from "react-icons/go";
import { FaRegTrashCan } from "react-icons/fa6";
import { useState, type Dispatch, type SetStateAction} from "react";
import EditingTask from "./EditingTask";
import { TbPointFilled } from "react-icons/tb";

export default function Tasks({values , setValues}:stateType) {
  return (
    <div className="w-full flex flex-col gap-2">
    {
        (values.length > 0)? values.map((el , index)=>{
            return(
                <List key={index} value = {el} setValues ={setValues} i = {index} values = {values}/>
            )
        }) : <p className="text-center text-[#131B2E] font-semibold font-Inter text-2xl">No Tasks</p>
    }
    </div>
  )
}


function List({value , setValues , i , values}:{value: Values , setValues: Dispatch<SetStateAction<Values[]>> , i:number , values:Values[]}) {
    const StyleIcon = "text-[#777587] text-[14px] ";
    const [isShow , setShow] = useState<boolean>(false)
    const Delete = ()=>{
        setValues((prev)=>prev.filter((el , index) => (index != i) && el));
    }
  return (
    <>
    <div className={`w-full p-4 rounded-xl bg-white flex gap-4.5 ${(value.isChecked == true)? "opacity-60" : "opacity-100"}`}>
        <input type="checkbox" checked={value.isChecked} onChange={(e)=>  setValues(prev =>
            prev.map((el, index) => index === i ? { ...el, isChecked: e.target.checked } : el))} className="checkbox checkbox-primary"/>
        <div className="flex flex-col gap-1 grow">
            <div className="flex gap-2">
                <h1 className={`font-Inter font-semibold text-[14px] text-[#131B2E] leading-5  ${(value.isChecked == true) ?  "line-through" : "" }`}>{value.tasks}</h1>
                <div className =
                {(value.state == "High")?
                    "bg-[#FFDAD6] text-[#BA1A1A] font-Inter font-semibold text-[11px] leading-3.5 tracking-[0.22px] py-0.5 px-2 flex gap-1 items-center rounded-4xl"
                    :(value.state == "Medium")?
                    "bg-[#FEF3C7] text-[#92400E] font-Inter font-semibold text-[11px] leading-3.5 tracking-[0.22px] py-0.5 px-2 flex gap-1 items-center rounded-4xl" 
                    : (value.state == "Low")? 
                    "bg-[#E0F2FEB2] text-[#0369A1] font-Inter font-semibold text-[11px] leading-3.5 tracking-[0.22px] py-0.5 px-2 flex gap-1 items-center rounded-4xl": ""
                }>
                    <TbPointFilled/>
                    <h3>{value.state}</h3>
                </div>
            </div>
            <p className="font-Inter text-[12px] text-[#464555] leading-4">{value.description}</p>
        </div>
        <div className="flex gap-4">
            {(!value.isChecked) && <GoPencil className={StyleIcon} onClick={()=>setShow(!isShow)}/>}
            <FaRegTrashCan className={StyleIcon} onClick={Delete}/>
        </div>
    </div>
    {isShow && <EditingTask indx = {i} values = {values} setValues = {setValues} setShow = {setShow}/>}
    </>
  )
}

