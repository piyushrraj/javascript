let list = [];
let req = prompt("enter the request");
while (true) {
    if (req == "quit") {
        console.log("quitting app");
        break;
    }
    if (req == "add") {
        let data = prompt("enter the task which you want to add in list");
        list.push(data);
        console.log("task added");
    } else if (req == "list") {
        console.log("------------");
        for (let i = 0; i < list.length; i++) {
            console.log(i, list[i]);
        }
        console.log("------------");
    } else if (req == "delete") {
        let idx = prompt("enter the idx of task which u want to delete");
        list.splice(idx, 1);
        console.log("task deleted");
    } else {
        console.log("wrong input");
    }
    req = prompt("please enter your request");
}