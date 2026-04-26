function createTaskManager(){
    let tasks =[];

    return{
        addTask(task,priority='normal'){
            tasks.push({task,priority});
            console.log(`Added:"${task}"with priority:${priority}`)


        },
        addTasks(...items){
            items.forEach(item =>tasks.push({task:item, priority:'normal'}));
            console.log(`Added ${items.length}tasks.`)
        },
        listTasks(){
            if (tasks.length===0){
                console.log('No tasks yet!');
            }else{
                tasks.forEach((t,i)=>console.log(`${i}: [${t.priority}] ${t.task}`));
            }
            return tasks;
        },
        removeTask(index){
            const removed =tasks.splice(index,1);
            console.log(`Removed:"${removed[0].task}"`);
        },
        saveTasks(callback){
            console.log('saving....');
            setTimeout(()=>{
                callback(tasks);
            },1000);
        }
    }
}

const manager = createTaskManager();
manager.addTask('Buy milk');
manager.addTask('Study JS', 'high');
manager.addTasks('Walk dog', 'Read book', 'Cook dinner');
manager.listTasks();
manager.removeTask(0);
manager.saveTasks((savedTasks) => {
  console.log('Saved! Tasks:', savedTasks);
});