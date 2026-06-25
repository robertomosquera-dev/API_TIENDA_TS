import { prisma } from "./prisma.js";

async function main() {
  try {
    const exitsRoles = await prisma.role.count();

    if(exitsRoles > 0){
      throw new Error("Ya hay roles exitentes")
    }

    const permissionAdmin = ['create','update','delete','read','create_order'];
    const permissionUser = ['read','create_order'];
    const permissionAll = [...new Set([...permissionAdmin,...permissionUser])];

    await prisma.permission.createMany({
      data: permissionAll.map( name => ({name})) 
    });

    const permission = await prisma.permission.findMany();

    const permissionMap = new Map(permission.map(per => [per.name,per.id] ));

    await prisma.role.upsert({
      where:{
        name: 'ADMIN'
      },
      update:{},
      create:{
        name:'ADMIN',
        permissions:{
          connect: permissionAdmin.map(name => ({ id: permissionMap.get(name)!}))
        }
      }
    });

    await prisma.role.upsert({
      where:{
        name: 'USER'
      },
      update:{},
      create:{
        name:'USER',
        permissions:{
          connect: permissionUser.map(name => ({ id: permissionMap.get(name)!}))
        }
      }
    });
    

  } catch (error) {
    if(error instanceof Error){
      console.error(error.message);
    }
  }
}

main()
.finally(()=>prisma.$disconnect());