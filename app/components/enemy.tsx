import { Opponent } from "../types/item";

export default function Enemy({ data }: { data: Opponent | null }) {
  let display = <>
    <div className="text-4xl">👹</div>
  </>
  if (!data) return <div className="w-20"></div>;
  if (data?.hp <= 0) display = <><div className="text-4xl">💀</div></>;

  return <>
    <div className="flex items-center justify-center m-2">
      <div className="flex flex-col items-center transition-all duration-75 m-2">
        <div className="w-10 h-1 bg-gray-200 border border-black mb-1">
          <div className="h-full bg-red-500" style={{ width: `${(data.hp / data.maxHp) * 100}%` }} />
        </div>
        <span className="text-[8px] font-bold">Lv.{data.level}</span>
        {display}
      </div>
    </div>
  </>
}