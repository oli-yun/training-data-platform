import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            orderBy: { updatedAt: 'desc' },
            include: {
                _count: {
                    select: { workflowSteps: true, dataRecords: true }
                }
            }
        });
        return NextResponse.json(projects);
    } catch (error) {
        console.error('Failed to fetch projects:', error);
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const json = await request.json();
        const { name, description } = json;

        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }

        const project = await prisma.project.create({
            data: {
                name,
                description,
                workflowSteps: {
                    // Auto create initial default steps (0 to 7) based on user requirements
                    create: [
                        { name: '0. 导入功能点表格', stepType: 'IMPORT_SPEC', stepOrder: 0 },
                        { name: '1. 生成对话', stepType: 'GENERATE', stepOrder: 1 },
                        { name: '2. 批量导出', stepType: 'EXPORT', stepOrder: 2 },
                        { name: '3. 生成定制输出', stepType: 'GENERATE_CUSTOM', stepOrder: 3 },
                        { name: '4. 导出定制作业', stepType: 'EXPORT', stepOrder: 4 },
                        { name: '5. 人工标注导入', stepType: 'IMPORT', stepOrder: 5 },
                        { name: '6. 确定格式', stepType: 'FORMAT_DEFINE', stepOrder: 6 },
                        { name: '7. 最终转换', stepType: 'TRANSFORM', stepOrder: 7 },
                    ]
                }
            }
        });

        return NextResponse.json(project, { status: 201 });
    } catch (error) {
        console.error('Failed to create project:', error);
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
    }
}
