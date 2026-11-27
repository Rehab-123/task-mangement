import { MdOutlineEditNote } from "react-icons/md";
import { IoSaveOutline } from "react-icons/io5";
import type { Values } from "./types";
import { useEffect, useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";

export default function EditingTask({ indx, values, setValues, setShow }: { indx: number, values: Values[], setValues: Dispatch<SetStateAction<Values[]>>, setShow: Dispatch<SetStateAction<boolean>> }) {
    let inputStyle = "w-full rounded-md bg-[#F2F3FF] py-[10.5px] px-4 placeholder:font-Inter placeholder:text-[12px] placeholder:text-[#777587]";
    const [tasks, setTasks] = useState<string>("")
    const [description, setDescrip] = useState<string>("")
    const [state, setState] = useState<string>("")
    useEffect(() => {
        setTasks(values[indx].tasks);
        setDescrip(values[indx].description);
        setState(values[indx].state);
    }, [indx]);
    const handelSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setValues(prev => prev.map((el, index) => (
            (index == indx) ? { ...el, tasks, description, state } : el
        )))
        setShow(false)
    }
    return (
        <div className="w-full bg-white rounded-xl p-4 flex justify-center">
            <div className="container flex flex-col gap-2">
                <div className="flex justify-between">
                    <div className="flex items-center text-[#3525CD]">
                        <MdOutlineEditNote />
                        <h4 className="font-semibold text-[11px] leading-3.5 font-Inter tracking-[0.22px]">Editing Task</h4>
                    </div>
                    <p className="font-semibold text-[11px] leading-3.5 font-Inter tracking-[0.22px] text-[#464555]">Esc to cancel</p>
                </div>
                <form className="flex flex-col gap-4" onSubmit={handelSubmit}>
                    <div className="flex flex-col gap-4">
                        <input value={tasks} onChange={(e) => setTasks(e.target.value)} type="text" placeholder="Editing Task..."
                            className={inputStyle} />
                        <input value={description} onChange={(e) => setDescrip(e.target.value)} type="text" placeholder="Editing description..."
                            className={inputStyle} />
                    </div>
                    <div className="flex justify-between">
                        <div className="flex gap-2 items-center">
                            <label className="font-semibold text-[11px] leading-3.5 font-Inter tracking-[0.22px] text-[#464555]">Priority:</label>
                            <select className="w-42.75 p-2.5 bg-[#F2F3FF] rounded-md" value={state} onChange={(e) => setState(e.target.value)}>
                                <option value="Low">Low Priority</option>
                                <option value="Medium">Medium Priority</option>
                                <option value="High">High Priority</option>
                            </select>
                        </div>
                        <div className="flex gap-1">
                            <button className="text-[#131B2E] font-semibold text-[11px] leading-3.5 font-Inter tracking-[0.22px] bg-[#E2E7FF] rounded-md px-4 py-2.25" onClick={() => { setShow(false) }} type="button">Cancel</button>
                            <button className="text-white bg-[#4F46E5] rounded-md px-4 py-2.25 flex gap-2 items-center" type="submit">
                                <IoSaveOutline />
                                <p className="font-semibold text-[11px] leading-3.5 font-Inter tracking-[0.22px]">Save Changes</p>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
