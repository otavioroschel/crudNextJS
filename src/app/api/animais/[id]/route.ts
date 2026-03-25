import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

// 3. PUT: Atualiza os dados de um animal específico
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const resolvedParams = await params; 
    const id = Number(resolvedParams.id);
    const data = await request.json();

    const animalAtualizado = await prisma.animais.update({
      where: { id: id },
      data: {
        nome: data.nome,
        especie: data.especie,
        porte: data.porte,
        sexo: data.sexo,
        idade_estimada: data.idade_estimada ? Number(data.idade_estimada) : null,
        castrado: Boolean(data.castrado),
        vacinado: Boolean(data.vacinado),
        status_adocao: data.status_adocao
      },
    });

    return NextResponse.json(animalAtualizado, { status: 200 });
  } catch (error) {
    console.error("Erro no PUT:", error);
    return NextResponse.json(
      { error: 'Erro ao atualizar o animal.' },
      { status: 500 }
    );
  }
}

// 4. DELETE
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = Number(resolvedParams.id);

    await prisma.animais.delete({
      where: { id: id },
    });

    return NextResponse.json(
      { message: 'Animal removido com sucesso.' },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro no DELETE:", error);
    return NextResponse.json(
      { error: 'Erro ao deletar o animal.' },
      { status: 500 }
    );
  }
}