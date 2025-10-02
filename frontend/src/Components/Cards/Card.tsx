import { useContext, useEffect, useState } from "react";
import type { TaskModel } from "../../model/TaskModel";
import { AppContext } from "../../Context/context_api";
import { ModalEdit } from "../Modal/modalEdit";
import { ButtonCard, CardStyleBlue, CardStyleGreen, CardStyleRed, CardStyleYellow, ContainerCard, ContainerList, ContainerText, ContainerTitle, GridSection, ItemArea, ItemCard, ItemH3, ItemParagraph } from "./styled";
// import styled from "styled-components";


interface AppContextType {
    listAllTask: TaskModel[];
    setListAllTask: React.Dispatch<React.SetStateAction<TaskModel[]>>;
    list_Task: () => Promise<void>;
}


export const Card = () => {
    const { listAllTask, list_Task } = useContext(AppContext) as AppContextType;

    // estado global do modal
    const [open, setOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskModel | null>(null);

    useEffect(() => {
        list_Task();
    }, []);

    const handleOpen = (task: TaskModel) => {
        setSelectedTask(task);
        setOpen(true);
    };

    const handleClose = () => {
        setSelectedTask(null);
        setOpen(false);
    };

    const card_item = (category: string) => listAllTask.filter((item) => item.category === category).map((item) => {
        if (item.category === "Nada urgente") {
            return (
                <CardStyleBlue key={item.id}>
                    <ItemCard>
                        <ItemH3>Título</ItemH3>
                        <ItemParagraph>{item.title}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Subtítulo</ItemH3>
                        <ItemParagraph>{item.subtitle}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Descrição</ItemH3>
                        <ItemArea>{item.description}</ItemArea>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Categoria</ItemH3>
                        <ItemParagraph>{item.category}</ItemParagraph>
                    </ItemCard>

                    <ButtonCard onClick={() => handleOpen(item)}>Editar</ButtonCard>
                </CardStyleBlue>
            )
        } else if (item.category === "Pouco urgente") {
            return (
                <CardStyleYellow key={item.id}>
                    <ItemCard>
                        <ItemH3>Título</ItemH3>
                        <ItemParagraph>{item.title}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Subtítulo</ItemH3>
                        <ItemParagraph>{item.subtitle}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Descrição</ItemH3>
                        <ItemArea>{item.description}</ItemArea>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Categoria</ItemH3>
                        <ItemParagraph>{item.category}</ItemParagraph>
                    </ItemCard>

                    <ButtonCard onClick={() => handleOpen(item)}>Editar</ButtonCard>
                </CardStyleYellow>
            );
        } else if (item.category === "Urgente") {
            return (
                <CardStyleGreen key={item.id}>
                    <ItemCard>
                        <ItemH3>Título</ItemH3>
                        <ItemParagraph>{item.title}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Subtítulo</ItemH3>
                        <ItemParagraph>{item.subtitle}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Descrição</ItemH3>
                        <ItemArea>{item.description}</ItemArea>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Categoria</ItemH3>
                        <ItemParagraph>{item.category}</ItemParagraph>
                    </ItemCard>

                    <ButtonCard onClick={() => handleOpen(item)}>Editar</ButtonCard>
                </CardStyleGreen>
            );
        } else if (item.category === "Muito urgente") {
            return (
                <CardStyleRed key={item.id}>
                    <ItemCard>
                        <ItemH3>Título</ItemH3>
                        <ItemParagraph>{item.title}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Subtítulo</ItemH3>
                        <ItemParagraph>{item.subtitle}</ItemParagraph>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Descrição</ItemH3>
                        <ItemArea>{item.description}</ItemArea>
                    </ItemCard>
                    <ItemCard>
                        <ItemH3>Categoria</ItemH3>
                        <ItemParagraph>{item.category}</ItemParagraph>
                    </ItemCard>

                    <ButtonCard onClick={() => handleOpen(item)}>Editar</ButtonCard>
                </CardStyleRed>
            );
        }
    })

    const container = () => {
        return (
            <GridSection>

                <ContainerList>
                    <ContainerTitle>Pendente</ContainerTitle>
                    <ContainerCard>{card_item("Nada urgente")}</ContainerCard>
                </ContainerList>

                <hr />

                <ContainerList>
                    <ContainerTitle>Em andamento</ContainerTitle>
                    <ContainerCard>{card_item("Pouco urgente")}</ContainerCard>
                </ContainerList>

                <hr />

                <ContainerList>
                    <ContainerTitle>Concluído</ContainerTitle>
                    <ContainerCard>{card_item("Urgente")}</ContainerCard>
                </ContainerList>

                <hr />

                <ContainerList >
                    <ContainerTitle>Atrasado</ContainerTitle>
                    <ContainerCard>{card_item("Muito urgente")}</ContainerCard>
                </ContainerList>

                {/* único modal para todas as tasks */}
                <ModalEdit open={open} onClose={handleClose} task={selectedTask} />

            </GridSection>

        )

    }


    return (
        <>
            {listAllTask.length === 0 ? <ContainerText>Não há tarefas</ContainerText> : container()}
        </>

    );
};
