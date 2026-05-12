export let logs: string[] = [];
export const insertLog = (str: string) => {
  logs.push(str);
}
export const clearLogs = () => {
  logs = [];
}