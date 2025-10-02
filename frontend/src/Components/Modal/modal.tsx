import Modal from '@mui/material/Modal';
import { useContext, useState } from 'react';
import type { TaskModel } from '../../model/TaskModel';
import { AppContext } from '../../Context/context_api';
import { BoxStyle, ButtonCreate, ButtonStyle, FormStyle, InputStyle, SelectStyle, TextAreaStyled, TitleStyle } from './style';


interface AppContextType {
  list_Task: () => Promise<void>,
  newTask: TaskModel,
  setNewTask: React.Dispatch<React.SetStateAction<TaskModel>>,
  create_Task: (e: React.FormEvent) => Promise<void>,
}

export const ModalCreate = () => {
  const { newTask, setNewTask, create_Task } = useContext(AppContext) as AppContextType;
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  return (
    <div>
      <ButtonCreate onClick={handleOpen}>Criar Tarefa</ButtonCreate>
      <Modal open={open} onClose={handleClose} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">
        <BoxStyle>
          <TitleStyle>Criar Tarefa</TitleStyle>
          
          <FormStyle onSubmit={create_Task}>
            <InputStyle type="text" name="title" placeholder="Título" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
            <InputStyle type="text" name="subtitle" placeholder="Subtítulo" value={newTask.subtitle} onChange={(e) => setNewTask({ ...newTask, subtitle: e.target.value })} />
            <TextAreaStyled name="description" placeholder="Descrição" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
          
            <SelectStyle name="Categoria" value={newTask.category} onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}>
              <option value="">Escolha uma categoria:</option>
              <option value="Nada urgente">Nada urgente</option>
              <option value="Pouco urgente">Pouco urgente</option>
              <option value="Urgente">Urgente</option>
              <option value="Muito urgente">Muito urgente</option>
            </SelectStyle>

            <ButtonStyle type="submit">Criar</ButtonStyle>
            
          </FormStyle>
        </BoxStyle>
      </Modal>
    </div>



  );
}

