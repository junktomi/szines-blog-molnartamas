
export class Bejegyzes{
    title:string
    content :string
    color:string

    constructor(title:string, content:string, color:string){
        if(title.trim() === "" || content.trim() === ""){
            throw new Error("A mező nem lehet üres!")
        }
        if(color.length != 7){
            throw new Error("A szín pontosan 7 karakter hosszúságú")
        }
        if(color[1]!= "#"){
            throw new Error('A szín kód "#"-gel kezdődik')
        }
        
        this.title = title;
        this.content = content;
        this.color = color;
    }
}