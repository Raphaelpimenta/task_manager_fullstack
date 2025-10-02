import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { AppContext } from "../../Context/context_api";
import type { TaskModel } from "../../model/TaskModel";
import { useContext, useEffect } from "react";
import type { AppContextType } from "../../model/TypeContext";
import { BoxStyle, ButtonDelete, ButtonEdit, ButtonEditCancel, ButtonEditSave, InputStyleEdit, ParagraphEdit, TitleEdit, TitleStyle } from "./style";

const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
};

interface ModalEditProps {
    open: boolean;
    onClose: () => void;
    task: TaskModel | null;
}

export const ModalEdit = ({ open, onClose, task }: ModalEditProps) => {
    const {
        deleteTask,
        startEditingTitle,
        editingTaskTitleId,
        editingTitle,
        setEditingTitle,
        saveUpdateTitle,
        startEditingSubtitle,
        editingSubtitleId,
        editingSubtitle,
        setEditingSubtitle,
        saveUpdateSubtitle,
        startEditing,
        editingTaskId,
        editingDescription,
        setEditingDescription,
        saveUpdateDescription,
        setEditingTaskTitleId,
        setEditingSubtitleId,
        setEditingTaskId,
        listAllTask
    } = useContext(AppContext) as AppContextType;

    // sincroniza os estados de edição com a task selecionada
    useEffect(() => {
        if (!task) return;

        // encontra a versão atualizada da task
        const updatedTask = listAllTask.find(t => t.id === task.id);
        if (!updatedTask) return;

        if (editingTaskTitleId === task.id) {
            setEditingTitle(updatedTask.title);
        }
        if (editingSubtitleId === task.id) {
            setEditingSubtitle(updatedTask.subtitle);
        }
        if (editingTaskId === task.id) {
            setEditingDescription(updatedTask.description);
        }
    }, [
        task,
        editingTaskTitleId,
        editingSubtitleId,
        editingTaskId,
        listAllTask
    ]);

    // se não tiver task, apenas retorna Modal vazio
    if (!task) {
        return (
            <Modal open={open} onClose={onClose}>
                <Box sx={style}></Box>
            </Modal>
        );
    }

    // encontra a versão atualizada da task no listAllTask
    const currentTask = task ? listAllTask.find(t => t.id === task.id) : null;

    const isEditingTitle = editingTaskTitleId === task.id;
    const isEditingSubtitle = editingSubtitleId === task.id;
    const isEditing = editingTaskId === task.id;



    return (
        <Modal open={open} onClose={onClose}>
            <BoxStyle>
                <TitleStyle>Editar tarefa</TitleStyle>

                {/* Title */}
                {isEditingTitle ? (
                    <>
                        <TitleEdit>Título</TitleEdit>
                        <InputStyleEdit type="text" value={editingTitle} onChange={(e) => setEditingTitle(e.target.value)} />
                        <ButtonEditSave onClick={() => saveUpdateTitle(task.id!)}>💾 Salvar</ButtonEditSave>
                        <ButtonEditCancel onClick={() => setEditingTaskTitleId(null)}>❌ Cancelar</ButtonEditCancel>
                    </>
                ) : (
                    <>
                        <TitleEdit>Título</TitleEdit>
                        <ParagraphEdit>{currentTask?.title}</ParagraphEdit>
                        <ButtonEdit onClick={() => startEditingTitle(task)}>✏️ Editar</ButtonEdit>
                    </>
                )}

                {/* Subtitle */}
                {isEditingSubtitle ? (
                    <>
                        <TitleEdit>Subtítulo</TitleEdit>
                        <InputStyleEdit type="text" value={editingSubtitle} onChange={(e) => setEditingSubtitle(e.target.value)} />
                        <ButtonEditSave onClick={() => saveUpdateSubtitle(task.id!)}>💾 Salvar</ButtonEditSave>
                        <ButtonEditCancel onClick={() => setEditingSubtitleId(null)}>❌ Cancelar</ButtonEditCancel>
                    </>
                ) : (
                    <>
                        <TitleEdit>Subtítulo</TitleEdit>
                        <ParagraphEdit>{currentTask?.subtitle}</ParagraphEdit>
                        <ButtonEdit onClick={() => startEditingSubtitle(task)}>✏️ Editar</ButtonEdit>
                    </>
                )}

                {/* Description */}
                {isEditing ? (
                    <>
                        <TitleEdit>Descrição</TitleEdit>
                        <InputStyleEdit type="text" value={editingDescription} onChange={(e) => setEditingDescription(e.target.value)} />
                        <ButtonEditSave onClick={() => saveUpdateDescription(task.id!)}>💾 Salvar</ButtonEditSave>
                        <ButtonEditCancel onClick={() => setEditingTaskId(null)}>❌ Cancelar</ButtonEditCancel>
                    </>
                ) : (
                    <>
                        <TitleEdit>Descrição</TitleEdit>
                        <ParagraphEdit>{currentTask?.description}</ParagraphEdit>
                        <ButtonEdit onClick={() => startEditing(task)}>✏️ Editar</ButtonEdit>
                    </>
                )}

                <TitleEdit>Categoria</TitleEdit>
                <ParagraphEdit>{task.category}</ParagraphEdit>

                <ButtonDelete onClick={() => deleteTask(task.id!)}>🗑️ Deletar</ButtonDelete>
                
            </BoxStyle>
        </Modal>
    );
};
