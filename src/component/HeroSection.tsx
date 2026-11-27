import { useEffect, useState } from "react";
import AddTask from "./AddTask";
import OverviewPanel from "./OverviewPanel";
import Search from "./Search";
import Tasks from "./Tasks";
import type { Values } from "./types";

export default function HeroSection() {
  const [values, setValues] = useState<Values[]>(() => {
    const savedTasks = localStorage.getItem("Tasks");
    const obj = savedTasks ? JSON.parse(savedTasks) : [];
    return obj
  })
  useEffect(() => {
    let arrJson = JSON.stringify(values);
    localStorage.setItem("Tasks", arrJson);
  }, [values])
  const counts = values.reduce((acc, item) => {
    acc.all++;
    if (item.state == "High") acc.ch++;
    else if (item.state == "Low") acc.cl++;
    else if (item.state == "Medium") acc.cm++;

    if (item.isChecked == true) acc.comp++;
    return acc
  }, { all: 0, ch: 0, cl: 0, cm: 0, comp: 0 })
  const [search, setSearch] = useState("");
  const filterSearch = values.filter((el) => el.tasks.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="w-full h-dvh flex justify-center">
      <div className="container w-182 flex flex-col gap-6">
        <OverviewPanel counts={counts} />
        <AddTask setValues={setValues} />
        <Search counts={counts} search={search} setSearch={setSearch} />
        <Tasks values={filterSearch} setValues={setValues}/>
      </div>
    </div>
  )
}
