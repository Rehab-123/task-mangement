import {useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import Icon from "../assets/Icon.svg";
import type {Values} from "./types";


export default function AddTask({setValues} : {setValues: Dispatch<SetStateAction<Values[]>>}) {
    const [tasks , setTasks] = useState<string>("")
    const[description , setDescrip] = useState<string>("")
    const [state , setState] = useState<string>("Low")
    const handelSubmit = (e:SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(tasks != ""){
        setValues(prev => [...prev , {tasks , description , state , isChecked:false}])
        setTasks("")
        setDescrip("")
        }
    }
    let inputStyle = "w-full rounded-md bg-[#F2F3FF] py-[10.5px] px-4 placeholder:font-Inter placeholder:text-[12px] placeholder:text-[#777587]";
  return (
    <div className="w-full p-4 rounded-xl bg-white flex justify-center">
        <div className="container">
            <form className="flex flex-col gap-2" onSubmit={handelSubmit}>
                <div className="flex gap-2">
                    <div className="flex gap-2 items-center grow">
                        <img src={Icon}/>
                        <p className="text-[14px] text-[#777587] font-Inter">What needs to be done?</p>
                    </div>
                    <div className="flex gap-2">
                            <select className="w-42.75 p-2.5 bg-[#F2F3FF] rounded-md" value={state} onChange={(e)=>setState(e.target.value)}>
                            <option value="Low">Low Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="High">High Priority</option>
                            </select>
                            <button className="font-Inter text-[14px] leading-5 font-medium bg-[#4F46E5] text-white rounded-md py-2.5 px-6">+ Add Task</button>
                    </div>
                </div>
                <input value={tasks} onChange={(e)=>setTasks(e.target.value)} type="text" placeholder="Add Task..."
                 className={inputStyle}/>
                <input value={description} onChange={(e)=>setDescrip(e.target.value)} type="text" placeholder="Add a short description (optional)..."
                 className={inputStyle}/>
            </form>
        </div>
    </div>
  )
}
