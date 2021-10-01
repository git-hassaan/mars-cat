export interface Options{
    name: string,
    type:string
}
export interface IButton{
    name:string, 
    icon:React.ReactNode,
    options?:Options[],
    type:string
}