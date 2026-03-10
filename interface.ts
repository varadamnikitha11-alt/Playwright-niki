interface method{

    alert():void
    window():void
    
}

class Execute implements method{
    alert(): void {
        console.log("alert window")
    }
    window(): void {
        console.log(" window")
    }

}

let obj1= new Execute()
obj1.alert()
obj1.window()
