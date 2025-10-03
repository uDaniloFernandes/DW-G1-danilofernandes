import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from './components/ui/input';
import { Star } from 'lucide-react';

import './App.css';


interface Itask {
  id: number
  text: string
  isDone: boolean
  isFavorite: boolean
}

const inicialState: Itask[] = [];

function App() {

  const [tasks, setTasks] = useState(inicialState);
  const [inputName, setInputName] = useState("");


  function addTask() {

    if (inputName.trim().length <= 0) {
      return;
    }

    const existTask = tasks.find(task => task.text === inputName)

    if (existTask) {
      return;
    }

    const newTask: Itask = {
      id: Math.random(),
      text: inputName,
      isDone: false,
      isFavorite: false
    };

    setTasks((prevState) => [...prevState, newTask])
  }


  function taskDelete(id: number) {
    setTasks(prevTasks => prevTasks.filter(
      task => task.id != id)
    );
  }

  function cleanBar() {
    setInputName("")
  }


  function checkTask(id: number) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  }

  const handleFavoritar = (id: number) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, isFavorite: !task.isFavorite } : task
      )
    );
  };

  const favoriteTasks = tasks.filter(task => task.isFavorite);
  

  return (
    <div className="flex flex-col items-center gap-4 w-96">
        <div className="flex flex-row gap-2 w-full">
        <Input className="border border-gray-400 p-2 rounded-md w-full"
          onChange={(t) => setInputName(t.target.value)}
          value={inputName}
         />
        <Button className="bg-blue-500 text-white p-2 rounded-md"
          onClick={addTask}>
          New Task</Button>
        <Button className="bg-gray-400 text-white p-2 rounded-md"
          onClick={cleanBar}>
          Clean</Button>
        </div>

      <div className="flex flex-col h-screen w-screen justify-center items-center">
        <Tabs defaultValue="animais" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="tela_inicial">Tela Inicial</TabsTrigger>
            <TabsTrigger value="favoritos">Favoritos</TabsTrigger>
          </TabsList>

          <TabsContent value="tela_inicial">
            <div className="flex flex-col gap-2 w-full">
              {tasks.map((task) => {
                return (
                  <Card key={task.id} className="mb-2 w-full">
                    <CardContent className="flex flex-row p-4 items-center justify-between">
                      <div className="flex flex-row items-center gap-3">
                        <Checkbox
                          checked={task.isDone}
                          onCheckedChange={() => checkTask(task.id)}
                        />
                        <p className={task.isDone ? "line-through text-gray-500":""}>{task.text}</p>
                      </div>
                       <div className="flex flex-row gap-2">
                                <Button 
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleFavoritar(task.id)}
                                >
                                    <Star className={task.isFavorite ? "h-5 w-5 fill-yellow-400 text-yellow-400" : "h-5 w-5 text-gray-400"} />
                                </Button>
                                <Button className="bg-red-500 text-white p-2 rounded-md"
                                    onClick={() => taskDelete(task.id)}>
                                    Delete
                                </Button>
                            </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="favoritos">
            <div className="flex flex-col gap-2 w-full">
              {favoriteTasks.map((task) => {
                return (
                    <Card key={task.id} className="mb-2 w-full">
                        <CardContent className="flex flex-row p-4 items-center justify-between">
                            <div className="flex flex-row items-center gap-3">
                                <Checkbox
                                    checked={task.isDone}
                                    onCheckedChange={() => checkTask(task.id)}
                                />
                                <p className={task.isDone ? "line-through text-gray-500" : ""}>{task.text}</p>
                            </div>
                            <div className="flex flex-row gap-2">
                                <Button 
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleFavoritar(task.id)}
                                >
                                    <Star className={task.isFavorite ? "h-5 w-5 fill-yellow-400 text-yellow-400" : "h-5 w-5 text-gray-400"} />
                                </Button>
                                <Button className="bg-red-500 text-white p-2 rounded-md"
                                    onClick={() => taskDelete(task.id)}>
                                    Delete
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
      </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;