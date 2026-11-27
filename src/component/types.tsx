import type { Dispatch, SetStateAction } from "react"

export type Values = {tasks:string , description:string , state:string , isChecked:boolean} 

export type stateType = {values: Values[] , setValues: Dispatch<SetStateAction<Values[]>>}

