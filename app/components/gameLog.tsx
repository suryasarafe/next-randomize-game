export default function GameLog({ battleLog }: { battleLog: string[] }) {
  return <>
    <div className="w-full max-w-md bg-white h-25 overflow-y-scroll p-3">
      <ul className="space-y-1">
        {battleLog.map((log, i) => (
          <li key={i} className="flex justify-between bg-slate-200 p-1 rounded">
            <span className="text-slate-600 text-[10px]">{log}</span>
          </li>
        ))}
      </ul>
    </div>
  </>
}