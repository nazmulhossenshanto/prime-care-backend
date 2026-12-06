import app from "./app";
import config from "./config";
import { prisma } from "./lib/prisma";

const main = async () => {
  try {
    await prisma.$disconnect();
    console.log('Database connected successfully');
    app.listen(config.port, ()=>{
        console.log(
          `Your prime care backend server is runnig on port${config.port} 🚀`,
        );
    })
  } catch (error: any) {
    console.error("error starting the server :", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};


main();