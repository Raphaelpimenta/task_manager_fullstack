import { createContext, useState } from "react"
import type { TaskModel } from "../model/TaskModel"
import { api } from "../Service/api"

export const AppContext: any = createContext({})

export const AppContextProvider = ({ children }: any) => {

    const [listAllTask, setListAllTask] = useState<TaskModel[]>([])

    const list_Task = async function listTask() {

        try {
            const response = await api.get("/api/task");
            // console.log(response.data);
            return setListAllTask(response.data)
        } catch (error) {
            console.error(error);
        }

    }


    //Create Task
    const [newTask, setNewTask] = useState<TaskModel>({
        title: "",
        subtitle: "",
        description: "",
        category: ""
    })

    const create_Task = async function createTask(e: React.FormEvent) {
        e.preventDefault()

        try {
            const response = await api.post<TaskModel>("/api/task", {
                id: Date.now(),
                ...newTask

            })

            // Depois de salvar, busca tudo de novo
            await list_Task();

            // Limpa os inputs
            setNewTask({
                title: "",
                subtitle: "",
                description: "",
                category: ""
            });

            console.log(response.data)
            // setListAllTask(prev => [...prev, response.data])



        } catch (error) {

            console.error(error)

        }
    }



    // <<------------------------------------------------->>

    

    //delete
    // const [openn, setOpenn] = useState(true);

    const deleteTask = async (id: number) => {
        // const handleOpen = () => setOpen(true);
        // const handleClose = () => setOpen(false);

        try {
            await api.delete(`/api/task/${id}`)

            // Atualiza o estado removendo o item
            setListAllTask(prev => prev.filter(task => task.id !== id))
            // setOpenn(false)
            // return (
            //     <>
            //         <Modal open={open} onClose={handleClose}></Modal>
            //     </>
            // )

        } catch (error) {
            console.error(error)
        }
    }



    // --------------------------------------------------------------------------------

    //Title
    const [editingTaskTitleId, setEditingTaskTitleId] = useState<number | null>(null);
    const [editingTitle, setEditingTitle] = useState<string>("");

    const startEditingTitle = (task: TaskModel) => {
        setEditingTaskTitleId(task.id!);
        setEditingTitle(task.title);
    };

    const saveUpdateTitle = async (id: number) => {
        try {
            const response = await api.patch<TaskModel>(`/api/task/title/${id}`, {
                title: editingTitle
            })

            // Atualiza o estado local
            setListAllTask(prev => prev.map(task => task.id === id ? response.data : task));

            // Sai do modo edição
            setEditingTaskTitleId(null);
            setEditingTitle(editingTitle);

        } catch (error) {
            console.error(error);
        }

    }



    // --------------------------------------------------------------------------------

    //Subtitle
    const [editingSubtitleId, setEditingSubtitleId] = useState<number | null>(null);
    const [editingSubtitle, setEditingSubtitle] = useState<string>("");

    const startEditingSubtitle = (task: TaskModel) => {
        setEditingSubtitleId(task.id!);
        setEditingSubtitle(task.subtitle);
    };

    const saveUpdateSubtitle = async (id: number) => {
        try {
            const response = await api.patch(`/api/task/subtitle/${id}`, {
                subtitle: editingSubtitle
            })

            // Atualiza o estado local
            setListAllTask(prev => prev.map(task => task.id === id ? response.data : task));

            // Sai do modo edição
            setEditingSubtitleId(null);
            setEditingSubtitle(editingSubtitle);


        } catch (error) {
            console.error(error);
        }

    }



    // --------------------------------------------------------------------------------

    // Description
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editingDescription, setEditingDescription] = useState<string>("");

    const startEditing = (task: TaskModel) => {
        setEditingTaskId(task.id!);
        setEditingDescription(task.description);
    };


    const saveUpdateDescription = async (id: number) => {
        try {
            const response = await api.patch<TaskModel>(`/api/task/description/${id}`, {
                description: editingDescription,
            });

            // Atualiza o estado local
            setListAllTask(prev => prev.map(task => task.id === id ? response.data : task));

            // Sai do modo edição
            setEditingTaskId(null);
            setEditingDescription(editingDescription);
        } catch (error) {
            console.error(error);
        }
    };




    return (
        <AppContext.Provider value={{
            listAllTask, setListAllTask, list_Task, create_Task, newTask, setNewTask, deleteTask,
            startEditingTitle, editingTaskTitleId, editingTitle, setEditingTitle, saveUpdateTitle,
            startEditingSubtitle, editingSubtitleId, editingSubtitle, setEditingSubtitle, saveUpdateSubtitle,
            startEditing, editingTaskId, editingDescription, setEditingDescription, saveUpdateDescription, setEditingTaskTitleId, setEditingSubtitleId, setEditingTaskId}}>
            {children}
        </AppContext.Provider>
    )

}