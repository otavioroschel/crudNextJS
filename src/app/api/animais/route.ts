import prisma from '@/app/lib/prisma';
import { NextResponse } from 'next/server';


// 1. GET: Retorna a lista de todos os animais
export async function GET() {
  try {
    const animais = await prisma.animais.findMany({
      orderBy: { criado_em: 'desc' }, // Traz os mais recentes primeiro
    });
    
    // Status 200 (OK)
    return NextResponse.json(animais, { status: 200 }); 
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno ao buscar os animais.' },
      { status: 500 }
    );
  }
}

// POST: Cria um novo registro no banco
export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Validação simples dos campos obrigatórios
    if (!data.nome || !data.especie || !data.porte || !data.sexo) {
      return NextResponse.json(
        { error: 'Campos obrigatórios faltando: nome, espécie, porte ou sexo.' },
        { status: 400 } // Bad Request
      );
    }

    const novoAnimal = await prisma.animais.create({
  data: {
    nome: data.nome,
    especie: data.especie,
    porte: data.porte,
    sexo: data.sexo,
    idade_estimada: data.idade_estimada ? Number(data.idade_estimada) : null,
    castrado: Boolean(data.castrado),
    vacinado: Boolean(data.vacinado),
    status_adocao: data.status_adocao, 
  },
});

    // Status 201 (Created)
    return NextResponse.json(novoAnimal, { status: 201 });
  } catch (error) {
    console.error("Erro no POST:", error);
    return NextResponse.json(
      { error: 'Erro interno ao cadastrar o animal.' },
      { status: 500 }
    );
  }
}