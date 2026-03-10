var Execute = /** @class */ (function () {
    function Execute() {
    }
    Execute.prototype.alert = function () {
        console.log("alert window");
    };
    Execute.prototype.window = function () {
        console.log(" window");
    };
    return Execute;
}());
var obj1 = new Execute();
obj1.alert();
obj1.window();
