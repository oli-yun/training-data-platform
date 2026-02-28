import prisma from '../lib/prisma';

async function main() {
    const projects = await prisma.project.findMany({
        include: { workflowSteps: true }
    });

    for (const project of projects) {
        const hasImportSpec = project.workflowSteps.some((step: any) => step.stepType === 'IMPORT_SPEC');
        if (!hasImportSpec) {
            await prisma.workflowStep.create({
                data: {
                    projectId: project.id,
                    name: '0. 导入功能点表格',
                    stepType: 'IMPORT_SPEC',
                    stepOrder: 0
                }
            });
            console.log(`Added step 0 to project ${project.name}`);
        }
    }
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
